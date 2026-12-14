import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";
import { siteConfig as owner } from "../site.config.owner.js";
import { siteConfig as starter } from "../site.config.js";
import { renderSiteHtml } from "../scripts/render-site.mjs";
import { buildSite } from "../scripts/build-site.mjs";

const appRoot = fileURLToPath(new URL("../", import.meta.url));
const template = await readFile(path.join(appRoot, "brand.html"), "utf8");
const fork = structuredClone(starter);
fork.site.title = "Alex — Portfolio";
fork.site.signature = "Alex";
fork.hero.name = "Alex Chen";
fork.hero.kicker = "Alex's work";
fork.hero.role = "Designer · Developer";

describe("initial HTML identity", () => {
  for (const [profile, config] of [["owner", owner], ["custom fork", fork]]) {
    it(`renders ${profile} content before any JavaScript runs`, () => {
      const html = renderSiteHtml(template, config);
      const { document } = parseHTML(html);
      assert.equal(document.title, config.site.title);
      assert.equal(document.querySelector("#brandName").textContent, config.hero.name);
      assert.equal(document.querySelector("#siteSignature").textContent, config.site.signature);
      assert.equal(document.querySelector("#siteLogo").getAttribute("src"), config.site.logo);
      assert.equal(document.querySelector("#identityKicker").textContent, config.hero.kicker);
      assert.equal(document.querySelector("#identityRole").textContent, config.hero.role);
      assert.equal(document.querySelector("#identityIntroduction").textContent, config.hero.introduction.join(""));
      assert.equal(document.querySelector('meta[name="description"]').content, config.site.description);
      assert.equal(document.querySelector("#homeLink").getAttribute("aria-label"), config.site.homeLabel);
      assert.deepEqual(JSON.parse(document.querySelector("#siteConfig").textContent), config);
      assert.doesNotMatch(document.querySelector("#stageIdentity").textContent, /Your Name|YOUR ROLE/);
      assert.equal(document.querySelectorAll("[data-project-sheet]").length, config.projects.length);
      assert.equal(document.querySelector("#systemsStory").dataset.projectCount, String(config.projects.length));
      assert.equal(document.querySelector("#quickIndexProducts").textContent, config.systems.navLabel ?? "PRODUCTS");
      document.querySelectorAll("[data-project-sheet]").forEach((sheet, index) => {
        const project = config.projects[index];
        const image = sheet.querySelector("img");
        assert.equal(sheet.querySelector(".project-title").textContent, project.title);
        assert.equal(image.getAttribute("src"), project.image.src);
        assert.equal(Number(image.getAttribute("width")), project.image.width);
        assert.equal(Number(image.getAttribute("height")), project.image.height);
        assert.equal(sheet.querySelector(".project-visit").hasAttribute("hidden"), !project.link);
      });
      if (profile === "custom fork") {
        assert.equal(config.projects.length, 3);
        assert.doesNotMatch(html, /shanzoon/i);
      } else {
        assert.deepEqual(config.projects.map(({ title }) => title), ["Loomicc"]);
        assert.doesNotMatch(html, /灵境 AI 创作平台|漫剧有数|Project Two|Project Three/);
        assert.equal(document.querySelectorAll(".folder-portal").length, 4);
        assert.equal(document.querySelectorAll("#systemsContact a").length, 2);
      }
    });
  }

  it("keeps configured text and the embedded JSON safe at HTML boundaries", () => {
    const config = structuredClone(fork);
    config.hero.name = 'A & B </script><script id="injected">alert(1)</script>';
    config.site.description = 'Quotes " & < >';
    const { document } = parseHTML(renderSiteHtml(template, config));
    assert.equal(document.querySelector("#brandName").textContent, config.hero.name);
    assert.equal(document.querySelector('meta[name="description"]').content, config.site.description);
    assert.equal(document.querySelector("#injected"), null);
    assert.deepEqual(JSON.parse(document.querySelector("#siteConfig").textContent), config);
    assert.equal(document.querySelectorAll("script").length, 2);
  });

  it("keeps browser configuration identical to the HTML even on an owner hostname or conflicting query", () => {
    const html = renderSiteHtml(template, fork);
    const code = `
      import { readFileSync } from 'node:fs';
      import { parseHTML } from 'linkedom';
      globalThis.document = parseHTML(readFileSync(0, 'utf8')).document;
      globalThis.location = new URL('https://me.shanzoon.art/?profile=owner');
      const { siteConfig } = await import('./site-profile.js');
      process.stdout.write(JSON.stringify(siteConfig));
    `;
    const config = JSON.parse(execFileSync(process.execPath, ["--input-type=module", "-e", code], { cwd: appRoot, input: html, encoding: "utf8" }));
    assert.deepEqual(config, fork);
  });
});

describe("static production build", () => {
  it("builds complete, identical entries and ships only public runtime resources", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "trend-atlas-build-"));
    try {
      for (const config of [owner, fork]) {
        const output = await buildSite(config, path.join(root, "dist"), { includeRadio: config === owner });
        const html = await readFile(path.join(output, "index.html"), "utf8");
        assert.equal(html, await readFile(path.join(output, "brand.html"), "utf8"));
        const { document } = parseHTML(html);
        assert.equal(document.querySelector("#brandName").textContent, config.hero.name);
        assert.doesNotMatch(html, /http-equiv="refresh"|location\.replace/);
        for (const element of document.querySelectorAll("[src], link[href]")) {
          const reference = element.getAttribute("src") || element.getAttribute("href");
          if (reference?.startsWith("/")) await readFile(path.join(output, reference.split("?")[0]));
        }
        await readFile(path.join(output, config.archive.manifestPath));
        const names = await readdir(output);
        if (config === owner) {
          const radio = await readFile(path.join(output, "radio/index.html"), "utf8");
          assert.match(radio, /BACKYARD FM/);
          assert.doesNotMatch(html, /href=["'](?:\.\/|\/)radio\//);
          const voice = await readFile(path.join(output, "radio/assets/live/welcome-1.wav"));
          assert.equal(voice.subarray(0, 4).toString(), "RIFF");
        } else assert.ok(!names.includes("radio"), "forks must not publish the owner radio");
        for (const privateFile of ["server.mjs", "node_modules", "scripts", ".env", ".wrangler", "package.json"]) assert.ok(!names.includes(privateFile));
        const assets = await readdir(path.join(output, "assets"));
        const featureAssets = config.archive.homeFeature
          ? [config.archive.homeFeature.src, config.archive.homeFeature.smallSrc].map((asset) => path.basename(asset))
          : [];
        const projectAssets = config.projects
          .map(({ image }) => image.src)
          .filter((src) => src.startsWith("/assets/"))
          .map((src) => path.basename(src));
        assert.ok(assets.every((file) => file.endsWith(".svg") || featureAssets.includes(file) || projectAssets.includes(file)), "only configured public art may be published");
        if (config.projects.some(({ link }) => link?.href === "/loomicc.html")) {
          const { document: casePage } = parseHTML(await readFile(path.join(output, "loomicc.html"), "utf8"));
          const screenshot = casePage.querySelector(".board img").getAttribute("src");
          assert.equal(screenshot, config.projects.find(({ link }) => link?.href === "/loomicc.html").image.src);
          assert.ok((await readFile(path.join(output, screenshot.slice(1)))).length > 0);
        }
        assert.equal(document.querySelectorAll('link[rel="stylesheet"]').length, 1);
        assert.match(document.querySelector('link[rel="stylesheet"]').getAttribute("href"), /^\/home-[a-f0-9]{12}\.css$/);
        const script = document.querySelector('script[type="module"]').getAttribute("src");
        assert.match(script, /^\/boot-[a-f0-9]{12}\.js$/);
        const js = await readFile(path.join(output, script.slice(1)), "utf8");
        assert.match(js, /import\("\.\/holographic\/gallery\.js"\)/, "3D code must not enter the startup bundle");
        if (config.archive.homeFeature) {
          const hero = document.querySelector("#dailyImage");
          assert.equal(hero.getAttribute("fetchpriority"), "high");
          assert.match(hero.getAttribute("srcset"), /560w.*960w/);
          assert.ok(hero.classList.contains("is-active"));
          assert.ok(featureAssets.every((file) => assets.includes(file)));
          const caseLink = document.querySelector(".project-visit");
          assert.equal(caseLink.getAttribute("target"), null, "internal case study should open in the same tab");
          assert.equal(caseLink.getAttribute("href"), "/loomicc.html");
          assert.match(await readFile(path.join(output, "loomicc.html"), "utf8"), /当前状态：个人自用原型/);
        } else assert.ok(!names.includes("loomicc.html"), "owner-specific case must not be shipped to default template");
        if (config.holographic) {
          for (const name of ["gallery.js", "card-scene.js", "css-card.js", "shaders.js", "vendor.js", "credits.html", "LICENSE-RuiC.txt", "LICENSE-three.txt"]) {
            await readFile(path.join(output, "holographic", name));
          }
          for (const id of ["redline", "telemetry", "synth"]) {
            const base = path.join(output, "holographic", id);
            const card = JSON.parse(await readFile(path.join(base, "card-config.json"), "utf8"));
            await readFile(path.join(base, "poster.webp"));
            for (const [role, reference] of Object.entries(card.assets)) {
              await readFile(path.join(base, reference));
              if (role !== "model") await readFile(path.join(base, reference.replace("assets/", "mobile/")));
            }
          }
          const published = await readdir(path.join(output, "holographic"), { recursive: true });
          assert.ok(published.every((file) => !/\.blend|\.png|node_modules|server\.mjs|verification|renders|tools|Downloads/i.test(file)), "only card web resources may be published");
        } else assert.ok(!names.includes("holographic"), "forks must not publish owner artwork implicitly");
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("rejects an invalid config before replacing an existing build", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "trend-atlas-build-"));
    try {
      const output = await buildSite(owner, path.join(root, "dist"));
      const before = await readFile(path.join(output, "index.html"), "utf8");
      const invalid = structuredClone(owner);
      invalid.hero.name = "";
      await assert.rejects(buildSite(invalid, output), /hero.name/);
      assert.equal(await readFile(path.join(output, "index.html"), "utf8"), before);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
