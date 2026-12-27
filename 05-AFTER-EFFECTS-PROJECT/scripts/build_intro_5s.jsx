/*
 * build_intro_5s.jsx
 * Autonomous Adobe After Effects 2027 Builder
 * Project: Kishore S — Developer Portfolio Showreel (FIRST 5-SECOND INTRO GATE)
 * Style DNA: Reverse-engineered from reference video 2.mp4 (DESIGNME) via reanimate
 * Specs: 1920 x 1080 | 30 FPS | 5.00s (150 frames) | Rec.709 | Motion Blur ON | Stereo Audio
 * Zero avatar photos. 100% native editable Shape Layers, Text, Expressions, Track Mattes & Precomps.
 * ES3-strict ExtendScript.
 */

(function () {
    var ROOT = "c:/Users/Kishore/Desktop/showreel";
    var AE_DIR = ROOT + "/05-AFTER-EFFECTS-PROJECT";
    var SAVE_AEP = AE_DIR + "/Kishore-Developer-Showreel.aep";
    try {
    app.beginUndoGroup("Build Kishore 5s Intro Showreel");

    // Clean start — create fresh project inside AE
    app.newProject();
    var proj = app.project;
    proj.bitsPerChannel = 8;
    try { proj.expressionEngine = "javascript-1.0"; } catch (e) {}

    var ASSETS = AE_DIR + "/assets";
    var EXPORT_MP4 = ROOT + "/07-FINAL-EXPORT/INTRO-5-SECOND-PREVIEW.mp4";

    var W = 1920, H = 1080, FPS = 30, DUR = 5.0;

    // Color Palette (Reference 2 inspired + Kishore Brand)
    var COL_BG       = "#FAFAFC";
    var COL_INK      = "#0F1116";
    var COL_MUTED    = "#5A6270";
    var COL_EYEBROW  = "#6B7280";
    var COL_LINE     = "#E2E7EF";
    var COL_BLUE     = "#2563EB";
    var COL_BLUE_LT  = "#DBEAFE";
    var COL_CHAMP    = "#D6CBB8";
    var COL_WHITE    = "#FFFFFF";
    var COL_DARK_UI  = "#0E1015";
    var COL_DARK_BAR = "#181B22";

    // Font fallback preference lists (verified on Windows 11 / AE 2027)
    var F_BOLD   = ["SegoeUI-Bold", "Arial-BoldMT", "SegoeUI"];
    var F_SEMI   = ["SegoeUI-Semibold", "SegoeUI-Bold", "Arial-BoldMT"];
    var F_REG    = ["SegoeUI", "ArialMT"];
    var F_LIGHT  = ["SegoeUI-Semilight", "SegoeUI-Light", "SegoeUI", "ArialMT"];
    var F_DISP   = ["Bahnschrift", "SegoeUI-Bold", "Arial-BoldMT"];
    var F_MONO   = ["Consolas-Bold", "Consolas", "CourierNewPSMT"];

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------
    function hexToRgb(hex) {
        hex = hex.replace("#", "");
        var r = parseInt(hex.substring(0, 2), 16) / 255.0;
        var g = parseInt(hex.substring(2, 4), 16) / 255.0;
        var b = parseInt(hex.substring(4, 6), 16) / 255.0;
        return [r, g, b];
    }

    function importFile(relPath, folder) {
        var f = new File(ASSETS + "/" + relPath);
        if (!f.exists) {
            throw new Error("Missing asset: " + f.fsName);
        }
        var io = new ImportOptions(f);
        var item = proj.importFile(io);
        if (folder) item.parentFolder = folder;
        return item;
    }

    function setFontSafe(td, list) {
        for (var i = 0; i < list.length; i++) {
            try {
                td.font = list[i];
                return list[i];
            } catch (e) {}
        }
        return td.font;
    }

    function easeKey(prop, k, inSpeed, inInf, outSpeed, outInf) {
        var vt = prop.propertyValueType;
        var inE = new KeyframeEase(inSpeed, Math.max(0.1, Math.min(100, inInf)));
        var outE = new KeyframeEase(outSpeed, Math.max(0.1, Math.min(100, outInf)));
        var dims = 1;
        if (vt === PropertyValueType.TwoD) dims = 2;
        else if (vt === PropertyValueType.ThreeD) dims = 3;
        else if (vt === PropertyValueType.TwoD_SPATIAL || vt === PropertyValueType.ThreeD_SPATIAL || vt === PropertyValueType.OneD) dims = 1;
        var arrIn = [], arrOut = [];
        for (var i = 0; i < dims; i++) { arrIn.push(inE); arrOut.push(outE); }
        try {
            prop.setTemporalEaseAtKey(k, arrIn, arrOut);
        } catch (e) {
            try { prop.setTemporalEaseAtKey(k, [inE], [outE]); } catch (e2) {}
        }
    }

    function easeAll(prop, inInf, outInf) {
        for (var k = 1; k <= prop.numKeys; k++) {
            easeKey(prop, k, 0, inInf, 0, outInf);
        }
    }

    function makeRectShape(comp, name, cx, cy, w, h, roundness, fillHex, strokeHex, strokeW) {
        var l = comp.layers.addShape();
        l.name = name;
        l.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
        var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "RectGroup";
        var cont = grp.property("ADBE Vectors Group");
        var rect = cont.addProperty("ADBE Vector Shape - Rect");
        rect.property("ADBE Vector Rect Size").setValue([w, h]);
        if (roundness > 0) rect.property("ADBE Vector Rect Roundness").setValue(roundness);
        if (fillHex) {
            var fl = cont.addProperty("ADBE Vector Graphic - Fill");
            fl.property("ADBE Vector Fill Color").setValue(hexToRgb(fillHex));
        }
        if (strokeHex && strokeW > 0) {
            var st = cont.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(hexToRgb(strokeHex));
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
        }
        return l;
    }

    function makeEllipseShape(comp, name, cx, cy, rx, ry, fillHex, strokeHex, strokeW) {
        var l = comp.layers.addShape();
        l.name = name;
        l.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
        var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var cont = grp.property("ADBE Vectors Group");
        var el = cont.addProperty("ADBE Vector Shape - Ellipse");
        el.property("ADBE Vector Ellipse Size").setValue([rx * 2, ry * 2]);
        if (fillHex) {
            var fl = cont.addProperty("ADBE Vector Graphic - Fill");
            fl.property("ADBE Vector Fill Color").setValue(hexToRgb(fillHex));
        }
        if (strokeHex && strokeW > 0) {
            var st = cont.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(hexToRgb(strokeHex));
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
        }
        return l;
    }

    function makePathShape(comp, name, originX, originY, pts, closed, fillHex, strokeHex, strokeW, dashLen, gapLen) {
        var l = comp.layers.addShape();
        l.name = name;
        l.property("ADBE Transform Group").property("ADBE Position").setValue([originX, originY]);
        var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var cont = grp.property("ADBE Vectors Group");
        var shProp = cont.addProperty("ADBE Vector Shape - Group");
        var s = new Shape();
        s.vertices = pts;
        s.closed = closed;
        shProp.property("ADBE Vector Shape").setValue(s);
        if (fillHex) {
            var fl = cont.addProperty("ADBE Vector Graphic - Fill");
            fl.property("ADBE Vector Fill Color").setValue(hexToRgb(fillHex));
        }
        if (strokeHex && strokeW > 0) {
            var st = cont.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(hexToRgb(strokeHex));
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
            st.property("ADBE Vector Stroke Line Cap").setValue(2); // Round cap
            if (dashLen && dashLen > 0) {
                try {
                    var dashes = st.property("ADBE Vector Stroke Dashes");
                    var d1 = dashes.addProperty("ADBE Vector Stroke Dash 1");
                    d1.setValue(dashLen);
                    if (gapLen && gapLen > 0) {
                        var g1 = dashes.addProperty("ADBE Vector Stroke Gap 1");
                        g1.setValue(gapLen);
                    }
                } catch (de) {}
            }
        }
        return l;
    }

    function addTrim(shapeLayer) {
        return shapeLayer.property("ADBE Root Vectors Group").addProperty("ADBE Vector Filter - Trim");
    }

    function makeText(comp, name, textStr, x, y, size, colorHex, fontList, tracking, leading, just) {
        var l = comp.layers.addText(textStr);
        l.name = name;
        var tdProp = l.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tdProp.value;
        td.resetCharStyle();
        td.fontSize = size;
        td.fillColor = hexToRgb(colorHex);
        td.applyFill = true;
        td.applyStroke = false;
        setFontSafe(td, fontList);
        if (typeof tracking === "number") td.tracking = tracking;
        if (typeof leading === "number" && leading > 0) {
            td.autoLeading = false;
            td.leading = leading;
        }
        td.justification = just || ParagraphJustification.LEFT_JUSTIFY;
        tdProp.setValue(td);
        l.property("ADBE Transform Group").property("ADBE Position").setValue([x, y]);
        return l;
    }

    function addDropShadow(layer, colorHex, opacity255, direction, distance, softness) {
        var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        fx.property("ADBE Drop Shadow-0001").setValue(hexToRgb(colorHex));
        fx.property("ADBE Drop Shadow-0002").setValue(opacity255);
        fx.property("ADBE Drop Shadow-0003").setValue(direction);
        fx.property("ADBE Drop Shadow-0004").setValue(distance);
        fx.property("ADBE Drop Shadow-0005").setValue(softness);
        return fx;
    }

    function addDirectionalBlur(layer, direction) {
        var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Motion Blur");
        fx.property("ADBE Motion Blur-0001").setValue(direction);
        fx.property("ADBE Motion Blur-0002").setValue(0);
        return fx;
    }

    function addOpacityFade(layer, t0, v0, t1, v1) {
        var op = layer.property("ADBE Transform Group").property("ADBE Opacity");
        op.setValueAtTime(t0, v0);
        op.setValueAtTime(t1, v1);
        easeAll(op, 65, 65);
        return op;
    }

    // Add K monogram vector layers centered at (cx, cy) with exact height hPx
    // Exact geometry from 01-BRAND/Logo/K-Monogram-Black-Flat.svg
    function addKMonogram(comp, prefix, cx, cy, hPx, fillHex, bevelHex) {
        var s = hPx / 348.0;
        var ox = 255.8, oy = 256.0;
        function pt(x, y) { return [(x - ox) * s, (y - oy) * s]; }

        var stemPts = [pt(127.2, 82), pt(187.2, 82), pt(187.2, 430), pt(127.2, 430)];
        var upPts   = [pt(213.2, 245), pt(213.2, 211), pt(316.4, 82), pt(384.4, 82), pt(254.0, 245)];
        var lowPts  = [pt(213.2, 267), pt(213.2, 301), pt(316.4, 430), pt(384.4, 430), pt(254.0, 267)];

        var lStem = makePathShape(comp, prefix + "_Stem", cx, cy, stemPts, true, fillHex, null, 0);
        var lUp   = makePathShape(comp, prefix + "_Upper", cx, cy, upPts, true, fillHex, null, 0);
        var lLow  = makePathShape(comp, prefix + "_Lower", cx, cy, lowPts, true, fillHex, null, 0);

    // Subtle Champagne inner bevel lines (refined delicate 1.1px luxury glint)
    if (bevelHex) {
        var bw = Math.max(0.8, 1.3 * s);
        var bStem = makePathShape(comp, prefix + "_BevelStem", cx, cy, [pt(157.2, 112), pt(157.2, 400)], false, null, bevelHex, bw);
        var bUp   = makePathShape(comp, prefix + "_BevelUp", cx, cy, [pt(323.2, 116), pt(239.2, 221)], false, null, bevelHex, bw);
        var bLow  = makePathShape(comp, prefix + "_BevelLow", cx, cy, [pt(323.2, 396), pt(239.2, 291)], false, null, bevelHex, bw);
        return { stem: lStem, upper: lUp, lower: lLow, bStem: bStem, bUp: bUp, bLow: bLow };
    }
        return { stem: lStem, upper: lUp, lower: lLow };
    }

    // -------------------------------------------------------------------------
    // Project Panel Organization
    // -------------------------------------------------------------------------
    var fComps  = proj.items.addFolder("01_COMPS");
    var fAssets = proj.items.addFolder("02_ASSETS");

    var imgDotGrid = importFile("bg-dotgrid-1920x1080.png", fAssets);
    var imgAurora  = importFile("hero-aurora-card.png", fAssets);
    var imgGroomup = importFile("groomup-homepage.png", fAssets);
    var imgHershey = importFile("hershey-splash.png", fAssets);
    var imgJourney = importFile("journey-hero.png", fAssets);
    var imgMenuAR  = importFile("menuar-expanded.png", fAssets);
    var wavSfx     = importFile("intro-sfx-stereo.wav", fAssets);

    // -------------------------------------------------------------------------
    // PRE_05_DOT_BURST (720x720) — Explosive Electric-Blue Halftone Radial Burst
    // Mirrors ref_video_2 (3.75s - 4.25s) click burst with crisp vector rings
    // -------------------------------------------------------------------------
    var cBurst = proj.items.addComp("PRE_05_DOT_BURST", 720, 720, 1, DUR, FPS);
    cBurst.parentFolder = fComps;
    cBurst.motionBlur = true;

    var ringSpecs = [
        { r0: 28,  r1: 112, count: 10, dot: 6.4, delay: 0.00 },
        { r0: 36,  r1: 152, count: 14, dot: 5.8, delay: 0.025 },
        { r0: 44,  r1: 192, count: 18, dot: 5.2, delay: 0.05 },
        { r0: 52,  r1: 230, count: 24, dot: 4.5, delay: 0.075 },
        { r0: 60,  r1: 266, count: 30, dot: 3.9, delay: 0.10 },
        { r0: 68,  r1: 300, count: 36, dot: 3.3, delay: 0.125 },
        { r0: 76,  r1: 332, count: 40, dot: 2.7, delay: 0.15 }
    ];
    var CLICK_T = 3.62;

    for (var ri = 0; ri < ringSpecs.length; ri++) {
        var sp = ringSpecs[ri];
        var rl = cBurst.layers.addShape();
        rl.name = "Halftone_Ring_" + ri;
        rl.property("ADBE Transform Group").property("ADBE Position").setValue([360, 360]);
        var rootV = rl.property("ADBE Root Vectors Group");
        for (var di = 0; di < sp.count; di++) {
            var ang = (di / sp.count) * Math.PI * 2 + (ri % 2) * (Math.PI / sp.count);
            var px = Math.cos(ang) * 100;
            var py = Math.sin(ang) * 100;
            var dg = rootV.addProperty("ADBE Vector Group");
            var dc = dg.property("ADBE Vectors Group");
            var el = dc.addProperty("ADBE Vector Shape - Ellipse");
            el.property("ADBE Vector Ellipse Size").setValue([sp.dot, sp.dot]);
            el.property("ADBE Vector Ellipse Position").setValue([px, py]);
            var fl = dc.addProperty("ADBE Vector Graphic - Fill");
            fl.property("ADBE Vector Fill Color").setValue(hexToRgb(ri % 2 === 0 ? COL_BLUE : "#3B82F6"));
        }
        // Animate radial expansion using Scale + gentle Rotation + Opacity pulse
        var tStart = CLICK_T + sp.delay;
        var sc = rl.property("ADBE Transform Group").property("ADBE Scale");
        var s0 = (sp.r0 / 100.0) * 100.0;
        var s1 = (sp.r1 / 100.0) * 100.0;
        sc.setValueAtTime(tStart, [s0 * 0.65, s0 * 0.65, 100]);
        sc.setValueAtTime(tStart + 0.42, [s1, s1, 100]);
        sc.setValueAtTime(tStart + 0.92, [s1 * 1.12, s1 * 1.12, 100]);
        easeKey(sc, 1, 0, 20, 0, 88);
        easeKey(sc, 2, 0, 82, 0, 35);
        easeKey(sc, 3, 0, 60, 0, 60);

        var op = rl.property("ADBE Transform Group").property("ADBE Opacity");
        op.setValueAtTime(tStart - 0.02, 0);
        op.setValueAtTime(tStart + 0.04, ri < 3 ? 72 : 52);
        op.setValueAtTime(tStart + 0.34, ri < 3 ? 62 : 42);
        op.setValueAtTime(tStart + 0.88, 0);
        easeAll(op, 45, 45);
        rl.motionBlur = true;
    }

    // -------------------------------------------------------------------------
    // PRE_04_GROOMUP_PREVIEW (720x420) — Sleek Dark macOS Browser Window
    // Real groomup-homepage.png (NO avatar)
    // -------------------------------------------------------------------------
    var cGroom = proj.items.addComp("PRE_04_GROOMUP_PREVIEW", 720, 420, 1, DUR, FPS);
    cGroom.parentFolder = fComps;

    // Mask rounded frame
    var gMatte = makeRectShape(cGroom, "Browser_Round_Matte", 360, 210, 720, 420, 16, COL_WHITE, null, 0);
    // Background dark browser shell
    var gShell = makeRectShape(cGroom, "Browser_Shell", 360, 210, 720, 420, 16, COL_DARK_UI, null, 0);
    // Real screenshot inside viewport (Y: 38..420)
    var gImg = cGroom.layers.add(imgGroomup);
    gImg.name = "Groomup_Live_Capture";
    gImg.property("ADBE Transform Group").property("ADBE Scale").setValue([37.6, 37.6, 100]);
    gImg.property("ADBE Transform Group").property("ADBE Position").setValue([360, 240]);
    // Subtle alive scroll during settle (4.2s -> 5.0s)
    var gPos = gImg.property("ADBE Transform Group").property("ADBE Position");
    gPos.setValueAtTime(3.9, [360, 242]);
    gPos.setValueAtTime(5.0, [360, 224]);
    easeAll(gPos, 45, 45);
    gImg.setTrackMatte(gMatte, TrackMatteType.ALPHA);

    // Top dark chrome bar (Y: 0..38)
    makeRectShape(cGroom, "Browser_TopBar", 360, 19, 720, 38, 0, COL_DARK_BAR, null, 0);
    makeLineShapeSafe(cGroom, "Browser_Divider", 0, 38, 720, 38, "#2A2F3A", 1);
    makeEllipseShape(cGroom, "Dot_Close", 22, 19, 5.2, 5.2, "#FF5F57", null, 0);
    makeEllipseShape(cGroom, "Dot_Min",   39, 19, 5.2, 5.2, "#FEBC2E", null, 0);
    makeEllipseShape(cGroom, "Dot_Max",   56, 19, 5.2, 5.2, "#28C840", null, 0);
    makeRectShape(cGroom, "URL_Pill", 360, 19, 250, 22, 6, "#232833", null, 0);
    makeText(cGroom, "URL_Text", "groomup-app.vercel.app", 360, 24, 11.5, "#B7C0CF", F_REG, 20, 0, ParagraphJustification.CENTER_JUSTIFY);

    // Crisp inner hairline border
    makeRectShape(cGroom, "Browser_Border", 360, 210, 718, 418, 16, null, "#2B313D", 1.5);

    function makeLineShapeSafe(comp, name, x1, y1, x2, y2, strokeHex, strokeW, dashLen, gapLen) {
        return makePathShape(comp, name, 0, 0, [[x1, y1], [x2, y2]], false, null, strokeHex, strokeW, dashLen, gapLen);
    }

    // -------------------------------------------------------------------------
    // PRE_03_HERO_SHOWCASE_CARD (560x390) — Animated Morphing Gradient + Real Glimpse
    // Echoes ref_video_2 (1.50s - 2.50s) kinetic right-hand hero visual
    // -------------------------------------------------------------------------
    var cCard = proj.items.addComp("PRE_03_HERO_SHOWCASE_CARD", 560, 390, 1, DUR, FPS);
    cCard.parentFolder = fComps;
    cCard.motionBlur = true;

    // Animated morphing mask shape (squircle -> capsule -> card)
    var cardMask = cCard.layers.addShape();
    cardMask.name = "Morph_Mask";
    cardMask.property("ADBE Transform Group").property("ADBE Position").setValue([280, 195]);
    var cmGrp = cardMask.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var cmCont = cmGrp.property("ADBE Vectors Group");
    cmCont.addProperty("ADBE Vector Shape - Rect");
    cmCont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue([1, 1, 1]);
    var cmRect = cmCont.property("ADBE Vector Shape - Rect");
    var cmSize = cmRect.property("ADBE Vector Rect Size");
    var cmRound = cmRect.property("ADBE Vector Rect Roundness");

    cmSize.setValueAtTime(1.40, [260, 260]);
    cmSize.setValueAtTime(1.74, [370, 330]);
    cmSize.setValueAtTime(2.08, [440, 290]);
    cmSize.setValueAtTime(2.42, [548, 368]);
    easeAll(cmSize, 78, 78);

    cmRound.setValueAtTime(1.40, 130);
    cmRound.setValueAtTime(1.74, 92);
    cmRound.setValueAtTime(2.08, 145);
    cmRound.setValueAtTime(2.42, 22);
    easeAll(cmRound, 78, 78);

    // Rich Aurora Gradient Backdrop drifting gently
    var aur = cCard.layers.add(imgAurora);
    aur.name = "Aurora_Mesh";
    var aurSc = aur.property("ADBE Transform Group").property("ADBE Scale");
    aurSc.setValueAtTime(1.40, [74, 74, 100]);
    aurSc.setValueAtTime(2.85, [86, 86, 100]);
    var aurPos = aur.property("ADBE Transform Group").property("ADBE Position");
    aurPos.setValueAtTime(1.40, [252, 210]);
    aurPos.setValueAtTime(2.85, [312, 178]);
    easeAll(aurPos, 55, 55);
    aur.setTrackMatte(cardMask, TrackMatteType.ALPHA);

    // Real project quick flashes inside card (subtle frosted luxury integration!)
    var cMask2 = cCard.layers.addShape();
    cMask2.name = "Inner_Mask_Groomup";
    cMask2.property("ADBE Transform Group").property("ADBE Position").setValue([280, 195]);
    var g2 = cMask2.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var r2 = g2.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect");
    r2.property("ADBE Vector Rect Size").setValue([480, 300]);
    r2.property("ADBE Vector Rect Roundness").setValue(14);
    g2.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue([1, 1, 1]);

    var cardGroom = cCard.layers.add(imgGroomup);
    cardGroom.name = "Teaser_Groomup";
    cardGroom.property("ADBE Transform Group").property("ADBE Scale").setValue([27, 27, 100]);
    cardGroom.property("ADBE Transform Group").property("ADBE Position").setValue([280, 195]);
    var cgOp = cardGroom.property("ADBE Transform Group").property("ADBE Opacity");
    cgOp.setValueAtTime(2.05, 0);
    cgOp.setValueAtTime(2.24, 96);
    cgOp.setValueAtTime(2.60, 96);
    cgOp.setValueAtTime(2.74, 0);
    easeAll(cgOp, 60, 60);
    var cgSc = cardGroom.property("ADBE Transform Group").property("ADBE Scale");
    cgSc.setValueAtTime(2.05, [29, 29, 100]);
    cgSc.setValueAtTime(2.58, [26.2, 26.2, 100]);
    easeAll(cgSc, 70, 70);
    cardGroom.setTrackMatte(cMask2, TrackMatteType.ALPHA);

    // Center white crisp K Monogram floating over aurora before Groomup flashes in
    var cardKNull = cCard.layers.addNull();
    cardKNull.name = "Card_K_Ctrl";
    cardKNull.property("ADBE Transform Group").property("ADBE Position").setValue([280, 195]);
    var ck = addKMonogram(cCard, "CardK", 280, 195, 94, COL_WHITE, null);
    var ckParts = [ck.stem, ck.upper, ck.lower];
    for (var ci = 0; ci < ckParts.length; ci++) {
        ckParts[ci].parent = cardKNull;
        var cop = ckParts[ci].property("ADBE Transform Group").property("ADBE Opacity");
        cop.setValueAtTime(1.42, 0);
        cop.setValueAtTime(1.68, 95);
        cop.setValueAtTime(2.02, 95);
        cop.setValueAtTime(2.22, 0);
        easeAll(cop, 65, 65);
    }
    var ckSc = cardKNull.property("ADBE Transform Group").property("ADBE Scale");
    ckSc.setValueAtTime(1.42, [72, 72, 100]);
    ckSc.setValueAtTime(1.80, [104, 104, 100]);
    ckSc.setValueAtTime(2.15, [120, 120, 100]);
    easeAll(ckSc, 75, 75);

    // Subtle crisp glass rim
    var rim = makeRectShape(cCard, "Card_Rim", 280, 195, 546, 366, 22, null, "#FFFFFF", 1.5);
    var rimOp = rim.property("ADBE Transform Group").property("ADBE Opacity");
    rimOp.setValueAtTime(2.15, 0);
    rimOp.setValueAtTime(2.42, 42);
    easeAll(rimOp, 60, 60);

    // -------------------------------------------------------------------------
    // PRE_01_LOGO_HOOK (1920x1080) — Beat 0.00s -> 1.48s
    // Vector K construction -> Figma blue bounding box stretch -> KISHORE wordmark -> release
    // -------------------------------------------------------------------------
    var cLogo = proj.items.addComp("PRE_01_LOGO_HOOK", W, H, 1, DUR, FPS);
    cLogo.parentFolder = fComps;
    cLogo.motionBlur = true;
    cLogo.shutterAngle = 180;

    // Gallery off-white dot-grid background
    var bg1 = cLogo.layers.add(imgDotGrid);
    bg1.name = "BG_DotGrid";

    // Subtle breathing concentric radial dotted halo behind logo (signature ref2 motif!)
    var halo = cLogo.layers.addShape();
    halo.name = "Subtle_Dot_Halo";
    halo.property("ADBE Transform Group").property("ADBE Position").setValue([960, 540]);
    var hRoot = halo.property("ADBE Root Vectors Group");
    for (var hr = 0; hr < 4; hr++) {
        var hRad = 180 + hr * 76;
        var hCount = 24 + hr * 12;
        for (var hd = 0; hd < hCount; hd++) {
            var ha = (hd / hCount) * Math.PI * 2;
            var hg = hRoot.addProperty("ADBE Vector Group");
            var hc = hg.property("ADBE Vectors Group");
            var hel = hc.addProperty("ADBE Vector Shape - Ellipse");
            hel.property("ADBE Vector Ellipse Size").setValue([3.2, 3.2]);
            hel.property("ADBE Vector Ellipse Position").setValue([Math.cos(ha) * hRad, Math.sin(ha) * hRad]);
            hc.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hexToRgb("#CBD5E1"));
        }
    }
    var hSc = halo.property("ADBE Transform Group").property("ADBE Scale");
    hSc.setValueAtTime(0.35, [86, 86, 100]);
    hSc.setValueAtTime(1.25, [118, 118, 100]);
    easeAll(hSc, 70, 70);
    var hOp = halo.property("ADBE Transform Group").property("ADBE Opacity");
    hOp.setValueAtTime(0.30, 0);
    hOp.setValueAtTime(0.68, 42);
    hOp.setValueAtTime(1.20, 0);
    easeAll(hOp, 55, 55);

    // Dotted horizontal vector construction guide line + anchor nodes
    var gLineL = makeLineShapeSafe(cLogo, "Guide_Left", 960, 540, 320, 540, "#94A3B8", 1.2, 4, 6);
    var gLineR = makeLineShapeSafe(cLogo, "Guide_Right", 960, 540, 1600, 540, "#94A3B8", 1.2, 4, 6);
    var trL = addTrim(gLineL).property("ADBE Vector Trim End");
    var trR = addTrim(gLineR).property("ADBE Vector Trim End");
    trL.setValueAtTime(0.05, 0); trL.setValueAtTime(0.38, 100); easeAll(trL, 78, 78);
    trR.setValueAtTime(0.05, 0); trR.setValueAtTime(0.38, 100); easeAll(trR, 78, 78);
    addOpacityFade(gLineL, 0.05, 0, 0.14, 70);
    addOpacityFade(gLineL, 0.90, 70, 1.08, 0);
    addOpacityFade(gLineR, 0.05, 0, 0.14, 70);
    addOpacityFade(gLineR, 0.90, 70, 1.08, 0);

    // Construction hollow anchor circles left & right of solo K
    var anchL = makeEllipseShape(cLogo, "Anchor_L", 904, 540, 4.5, 4.5, COL_WHITE, COL_BLUE, 1.8);
    var anchR = makeEllipseShape(cLogo, "Anchor_R", 1016, 540, 4.5, 4.5, COL_WHITE, COL_BLUE, 1.8);
    addOpacityFade(anchL, 0.10, 0, 0.22, 100); addOpacityFade(anchL, 0.42, 100, 0.50, 0);
    addOpacityFade(anchR, 0.10, 0, 0.22, 100); addOpacityFade(anchR, 0.42, 100, 0.50, 0);

    // Subtle coordinate micro-readout top-left of guide (engineering precision)
    var coordTxt = makeText(cLogo, "Coord_Tag", "x: 960   y: 540   vector.mark", 1036, 530, 12, "#94A3B8", F_MONO, 40, 0, ParagraphJustification.LEFT_JUSTIFY);
    addOpacityFade(coordTxt, 0.12, 0, 0.24, 90);
    addOpacityFade(coordTxt, 0.42, 90, 0.50, 0);

    // K Monogram Group Null (centers solo at 960, slides smoothly left to 752 as wordmark expands!)
    var kNull = cLogo.layers.addNull();
    kNull.name = "K_Mark_Ctrl";
    kNull.property("ADBE Transform Group").property("ADBE Position").setValue([960, 540]);
    var kPos = kNull.property("ADBE Transform Group").property("ADBE Position");
    kPos.setValueAtTime(0.45, [960, 540]);
    kPos.setValueAtTime(0.82, [752, 540]);
    easeKey(kPos, 1, 0, 20, 0, 86);
    easeKey(kPos, 2, 0, 86, 0, 20);

    // Subtle release settle bump on full lockup
    var kObj = addKMonogram(cLogo, "IntroK", 960, 540, 96, COL_INK, COL_CHAMP);
    var kList = [kObj.stem, kObj.upper, kObj.lower, kObj.bStem, kObj.bUp, kObj.bLow];
    for (var ki = 0; ki < kList.length; ki++) {
        kList[ki].parent = kNull;
        kList[ki].motionBlur = true;
    }

    // Crisp staggered entrance for the 3 geometric prisms of the K
    var stSc = kObj.stem.property("ADBE Transform Group").property("ADBE Scale");
    stSc.setValueAtTime(0.00, [100, 0, 100]);
    stSc.setValueAtTime(0.24, [100, 106, 100]);
    stSc.setValueAtTime(0.36, [100, 100, 100]);
    easeAll(stSc, 80, 80);

    var upPos = kObj.upper.property("ADBE Transform Group").property("ADBE Position");
    var upRest = upPos.value;
    upPos.setValueAtTime(0.06, [upRest[0] + 28, upRest[1] - 24]);
    upPos.setValueAtTime(0.34, upRest);
    easeAll(upPos, 85, 85);
    addOpacityFade(kObj.upper, 0.06, 0, 0.16, 100);

    var loPos = kObj.lower.property("ADBE Transform Group").property("ADBE Position");
    var loRest = loPos.value;
    loPos.setValueAtTime(0.11, [loRest[0] + 28, loRest[1] + 24]);
    loPos.setValueAtTime(0.38, loRest);
    easeAll(loPos, 85, 85);
    addOpacityFade(kObj.lower, 0.11, 0, 0.21, 100);

    // Subtle Champagne inner bevel gleam
    var bvList = [kObj.bStem, kObj.bUp, kObj.bLow];
    for (var bi = 0; bi < bvList.length; bi++) {
        var bOp = bvList[bi].property("ADBE Transform Group").property("ADBE Opacity");
        bOp.setValueAtTime(0.28, 0);
        bOp.setValueAtTime(0.55, 88);
        bOp.setValueAtTime(1.18, 55);
        easeAll(bOp, 60, 60);
    }

    // Track matte revealing KISHORE wordmark STRICTLY right of K monogram (zero overlap ghosting!)
    var wmMatte = makeRectShape(cLogo, "Wordmark_Reveal_Matte", 1030, 540, 440, 140, 0, COL_WHITE, null, 0);
    wmMatte.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-220, 0]);
    wmMatte.property("ADBE Transform Group").property("ADBE Position").setValue([800, 540]);
    var wmSc = wmMatte.property("ADBE Transform Group").property("ADBE Scale");
    wmSc.setValueAtTime(0.50, [0, 100, 100]);
    wmSc.setValueAtTime(0.84, [100, 100, 100]);
    easeKey(wmSc, 1, 0, 20, 0, 86);
    easeKey(wmSc, 2, 0, 86, 0, 20);

    // Wordmark "KISHORE" cleanly spaced beside K monogram
    var wordmark = makeText(cLogo, "Wordmark_KISHORE", "KISHORE", 806, 571, 86, COL_INK, F_BOLD, 30, 0, ParagraphJustification.LEFT_JUSTIFY);
    wordmark.motionBlur = true;
    var wmX = wordmark.property("ADBE Transform Group").property("ADBE Position");
    wmX.setValueAtTime(0.50, [834, 571]);
    wmX.setValueAtTime(0.84, [806, 571]);
    easeKey(wmX, 1, 0, 20, 0, 86);
    easeKey(wmX, 2, 0, 86, 0, 20);
    var wmOp = wordmark.property("ADBE Transform Group").property("ADBE Opacity");
    wmOp.setValueAtTime(0.49, 0);
    wmOp.setValueAtTime(0.57, 100);
    easeAll(wmOp, 50, 50);
    wordmark.setTrackMatte(wmMatte, TrackMatteType.ALPHA);

    // Micro tracked subtitle sliding softly below wordmark after lockup release
    var introSub = makeText(cLogo, "Intro_Role_Micro", "AI SOFTWARE DEVELOPER  •  FULL-STACK  •  UI/UX", 960, 626, 13, COL_BLUE, F_SEMI, 220, 0, ParagraphJustification.CENTER_JUSTIFY);
    addOpacityFade(introSub, 0.88, 0, 1.06, 95);
    addOpacityFade(introSub, 1.24, 95, 1.38, 0);
    var isPos = introSub.property("ADBE Transform Group").property("ADBE Position");
    isPos.setValueAtTime(0.88, [960, 636]);
    isPos.setValueAtTime(1.10, [960, 626]);
    easeAll(isPos, 78, 78);

    // Electric-Blue Figma Selection Bounding Box (EXPRESSION-DRIVEN Handles + Live Dimension Badge!)
    var bbox = makeRectShape(cLogo, "Figma_BBox", 960, 540, 118, 124, 0, null, COL_BLUE, 2.0);
    var bbSize = bbox.property("ADBE Root Vectors Group").property("RectGroup").property("ADBE Vectors Group").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size");
    bbSize.setValueAtTime(0.40, [98, 112]);
    bbSize.setValueAtTime(0.46, [118, 124]);
    bbSize.setValueAtTime(0.84, [522, 124]);
    easeKey(bbSize, 1, 0, 40, 0, 80);
    easeKey(bbSize, 2, 0, 20, 0, 86);
    easeKey(bbSize, 3, 0, 86, 0, 20);
    addOpacityFade(bbox, 0.39, 0, 0.43, 100);
    addOpacityFade(bbox, 0.96, 100, 1.12, 0);

    // 4 white-filled blue-stroked corner handles locked to BBox via live expressions!
    var cornerSigns = [[-1, -1, "TL"], [1, -1, "TR"], [-1, 1, "BL"], [1, 1, "BR"]];
    for (var hi = 0; hi < cornerSigns.length; hi++) {
        var sx = cornerSigns[hi][0], sy = cornerSigns[hi][1];
        var hnd = makeRectShape(cLogo, "BBox_Handle_" + cornerSigns[hi][2], 960, 540, 10, 10, 0, COL_WHITE, COL_BLUE, 2.0);
        hnd.property("ADBE Transform Group").property("ADBE Position").expression =
            "var b = thisComp.layer('Figma_BBox');" +
            "var sz = b.content('RectGroup').content('Rectangle Path 1').size;" +
            "[b.transform.position[0] + (" + sx + ") * sz[0]/2, b.transform.position[1] + (" + sy + ") * sz[1]/2];";
        addOpacityFade(hnd, 0.39, 0, 0.43, 100);
        addOpacityFade(hnd, 0.96, 100, 1.10, 0);
    }

    // Floating Blue Dimension Badge Pill below right of BBox (Live W × H readout!)
    var dimPill = makeRectShape(cLogo, "Dim_Badge_Pill", 960, 622, 96, 24, 4, COL_BLUE, null, 0);
    dimPill.property("ADBE Transform Group").property("ADBE Position").expression =
        "var b = thisComp.layer('Figma_BBox');" +
        "var sz = b.content('RectGroup').content('Rectangle Path 1').size;" +
        "[b.transform.position[0], b.transform.position[1] + sz[1]/2 + 20];";
    addOpacityFade(dimPill, 0.41, 0, 0.46, 100);
    addOpacityFade(dimPill, 0.88, 100, 0.98, 0);

    var dimText = makeText(cLogo, "Dim_Badge_Text", "118 × 128", 960, 626, 11.5, COL_WHITE, F_MONO, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
    dimText.property("ADBE Text Properties").property("ADBE Text Document").expression =
        "var b = thisComp.layer('Figma_BBox');" +
        "var sz = b.content('RectGroup').content('Rectangle Path 1').size;" +
        "Math.round(sz[0]) + ' × ' + Math.round(sz[1]);";
    dimText.property("ADBE Transform Group").property("ADBE Position").expression =
        "var p = thisComp.layer('Dim_Badge_Pill').transform.position; [p[0], p[1] + 4.5];";
    addOpacityFade(dimText, 0.41, 0, 0.46, 100);
    addOpacityFade(dimText, 0.88, 100, 0.98, 0);

    // -------------------------------------------------------------------------
    // PRE_02_PORTFOLIO_SITE (1920x2600) — Crisp Full-Vector Site Canvas
    // Hero (Y: 0..1080) + Selected Work Accordion (Y: 1120..2480)
    // Seamless camera scroll & tight zoom into Row 01 '+' click + halftone burst!
    // -------------------------------------------------------------------------
    var cSite = proj.items.addComp("PRE_02_PORTFOLIO_SITE", W, 2600, 1, DUR, FPS);
    cSite.parentFolder = fComps;
    cSite.motionBlur = true;
    cSite.shutterAngle = 180;

    // Clean luminous site canvas (slightly brighter white than dot-grid for contrast!)
    var siteBg = makeRectShape(cSite, "Site_BG", 960, 1300, W, 2600, 0, "#FFFFFF", null, 0);

    // Subtle faint dot-grid accent inside Hero right zone
    var heroDotOverlay = cSite.layers.add(imgDotGrid);
    heroDotOverlay.name = "Hero_Subtle_Grid";
    heroDotOverlay.property("ADBE Transform Group").property("ADBE Position").setValue([960, 540]);
    heroDotOverlay.property("ADBE Transform Group").property("ADBE Opacity").setValue(55);

    // --- HERO SECTION (Y: 84..1080) ---
    var hEyebrow = makeText(cSite, "Hero_Eyebrow", "AI SOFTWARE DEVELOPER  ·  FULL-STACK  ·  UI/UX", 140, 272, 13.5, COL_EYEBROW, F_SEMI, 180, 0, ParagraphJustification.LEFT_JUSTIFY);
    addOpacityFade(hEyebrow, 1.48, 0, 1.78, 100);

    // Display Headline (word-rise via Position + Opacity / crisp Track Matte)
    var hL1 = makeText(cSite, "Hero_Headline_1", "Software that turns", 140, 366, 84, COL_INK, F_BOLD, -32, 92, ParagraphJustification.LEFT_JUSTIFY);
    var hL2 = makeText(cSite, "Hero_Headline_2", "ideas into products", 140, 460, 84, COL_INK, F_BOLD, -32, 92, ParagraphJustification.LEFT_JUSTIFY);

    var hl1M = makeRectShape(cSite, "HL1_Matte", 600, 336, 980, 108, 0, COL_WHITE, null, 0);
    var hl2M = makeRectShape(cSite, "HL2_Matte", 600, 430, 980, 108, 0, COL_WHITE, null, 0);
    hL1.setTrackMatte(hl1M, TrackMatteType.ALPHA);
    hL2.setTrackMatte(hl2M, TrackMatteType.ALPHA);

    var p1 = hL1.property("ADBE Transform Group").property("ADBE Position");
    p1.setValueAtTime(1.28, [140, 408]); p1.setValueAtTime(1.66, [140, 366]); easeAll(p1, 86, 86);
    var p2 = hL2.property("ADBE Transform Group").property("ADBE Position");
    p2.setValueAtTime(1.34, [140, 504]); p2.setValueAtTime(1.72, [140, 460]); easeAll(p2, 86, 86);

    var hSub1 = makeText(cSite, "Hero_Sub_1", "I design and engineer full-stack web apps, AR experiences,", 140, 536, 22, COL_MUTED, F_REG, 0, 34, ParagraphJustification.LEFT_JUSTIFY);
    var hSub2 = makeText(cSite, "Hero_Sub_2", "and modern digital brands — built cleanly end to end.", 140, 569, 22, COL_MUTED, F_REG, 0, 34, ParagraphJustification.LEFT_JUSTIFY);
    addOpacityFade(hSub1, 1.60, 0, 1.94, 100);
    addOpacityFade(hSub2, 1.68, 0, 2.02, 100);

    // Primary & Secondary Buttons
    var btn1Bg = makeRectShape(cSite, "Btn_ViewProjects_BG", 238, 660, 196, 56, 8, COL_BLUE, null, 0);
    var btn1Tx = makeText(cSite, "Btn_ViewProjects_Tx", "View projects", 238, 666, 17, COL_WHITE, F_SEMI, 10, 0, ParagraphJustification.CENTER_JUSTIFY);
    var btn2Bg = makeRectShape(cSite, "Btn_Contact_BG", 448, 660, 186, 56, 8, COL_WHITE, "#CBD5E1", 1.5);
    var btn2Tx = makeText(cSite, "Btn_Contact_Tx", "Get in touch", 448, 666, 17, COL_INK, F_SEMI, 10, 0, ParagraphJustification.CENTER_JUSTIFY);
    addOpacityFade(btn1Bg, 1.68, 0, 1.98, 100); addOpacityFade(btn1Tx, 1.68, 0, 1.98, 100);
    addOpacityFade(btn2Bg, 1.74, 0, 2.04, 100); addOpacityFade(btn2Tx, 1.74, 0, 2.04, 100);
    addDropShadow(btn1Bg, COL_BLUE, 60, 180, 14, 28);

    // Right-Side Animated Showcase Card (PRE_03) + Caption
    var heroCard = cSite.layers.add(cCard);
    heroCard.name = "Hero_Morph_Showcase";
    heroCard.property("ADBE Transform Group").property("ADBE Position").setValue([1500, 442]);
    heroCard.motionBlur = true;
    addDropShadow(heroCard, "#1E293B", 38, 180, 22, 52);

    var cardCapEyebrow = makeText(cSite, "Card_Cap_1", "FEATURED  ·  4 LIVE PRODUCTS", 1226, 678, 11.5, COL_EYEBROW, F_SEMI, 140, 0, ParagraphJustification.LEFT_JUSTIFY);
    var cardCapTitle   = makeText(cSite, "Card_Cap_2", "Groomup · MenuAR · Hershey · Journey", 1226, 706, 15.5, COL_INK, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
    var cardCapLink    = makeText(cSite, "Card_Cap_Link", "Scroll reel →", 1774, 706, 14, COL_BLUE, F_SEMI, 0, 0, ParagraphJustification.RIGHT_JUSTIFY);
    addOpacityFade(cardCapEyebrow, 1.62, 0, 1.92, 100);
    addOpacityFade(cardCapTitle, 1.68, 0, 1.98, 100);
    addOpacityFade(cardCapLink, 1.74, 0, 2.04, 100);

    // Bottom Hero Proof & Tech Stack Strip (NO avatar, NO fake client logos!)
    makeLineShapeSafe(cSite, "Hero_Proof_Rule", 140, 882, 1780, 882, COL_LINE, 1.2);
    var proofData = [
        { x: 140, big: "4+",         lbl: "Live shipped web & AR projects" },
        { x: 640, big: "Full-Stack", lbl: "React · Java · Spring Boot · MySQL" },
        { x: 1200, big: "Crafted UI", lbl: "Figma · Motion · Responsive Design" }
    ];
    for (var pi = 0; pi < proofData.length; pi++) {
        var pd = proofData[pi];
        var pb = makeText(cSite, "Proof_Big_" + pi, pd.big, pd.x, 944, 34, COL_INK, F_DISP, -10, 0, ParagraphJustification.LEFT_JUSTIFY);
        var pl = makeText(cSite, "Proof_Lbl_" + pi, pd.lbl, pd.x, 976, 15, COL_MUTED, F_REG, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        addOpacityFade(pb, 1.56 + pi * 0.05, 0, 1.84 + pi * 0.05, 100);
        addOpacityFade(pl, 1.60 + pi * 0.05, 0, 1.88 + pi * 0.05, 100);
    }
    makeLineShapeSafe(cSite, "Hero_Bottom_Rule", 140, 1030, 1780, 1030, COL_LINE, 1.2);

    // --- SECTION 2: SELECTED WORK ACCORDION (Y: 1180..2480) ---
    makeText(cSite, "Work_Eyebrow", "SELECTED WORK  ·  REAL PRODUCTS", 140, 1226, 13, COL_EYEBROW, F_SEMI, 180, 0, ParagraphJustification.LEFT_JUSTIFY);
    makeLineShapeSafe(cSite, "Row01_TopLine", 140, 1264, 1780, 1264, "#CBD5E1", 1.5);

    // Row 01 Header — GroomupApp (center Y = 1326, '+' center = [1736, 1326])
    makeText(cSite, "Row01_Num", "01", 140, 1346, 44, COL_INK, F_LIGHT, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
    makeText(cSite, "Row01_Title", "GroomupApp", 252, 1348, 52, COL_INK, F_SEMI, -20, 0, ParagraphJustification.LEFT_JUSTIFY);

    // Radial Halftone Dot Burst BEHIND the '+' button!
    var burstLayer = cSite.layers.add(cBurst);
    burstLayer.name = "Click_Halftone_Burst";
    burstLayer.property("ADBE Transform Group").property("ADBE Position").setValue([1736, 1326]);

    // Electric-Blue '+' Icon (Horizontal bar stays -> Vertical bar shrinks smoothly into '−' on click!)
    var plusH = makeRectShape(cSite, "Row01_Plus_H", 1736, 1326, 46, 3.6, 1, COL_BLUE, null, 0);
    var plusV = makeRectShape(cSite, "Row01_Plus_V", 1736, 1326, 3.6, 46, 1, COL_BLUE, null, 0);
    var pvSc = plusV.property("ADBE Transform Group").property("ADBE Scale");
    pvSc.setValueAtTime(CLICK_T, [100, 100, 100]);
    pvSc.setValueAtTime(CLICK_T + 0.22, [100, 0, 100]);
    easeAll(pvSc, 82, 82);
    var pvRot = plusV.property("ADBE Transform Group").property("ADBE Rotate Z");
    pvRot.setValueAtTime(CLICK_T, 0);
    pvRot.setValueAtTime(CLICK_T + 0.22, 90);
    easeAll(pvRot, 82, 82);

    // Subtle expanding click ring halo right on '+'
    var clickRing = makeEllipseShape(cSite, "Click_Ripple_Ring", 1736, 1326, 34, 34, null, COL_BLUE, 2.5);
    var crSc = clickRing.property("ADBE Transform Group").property("ADBE Scale");
    crSc.setValueAtTime(CLICK_T, [40, 40, 100]);
    crSc.setValueAtTime(CLICK_T + 0.45, [220, 220, 100]);
    easeAll(crSc, 82, 82);
    var crOp = clickRing.property("ADBE Transform Group").property("ADBE Opacity");
    crOp.setValueAtTime(CLICK_T - 0.01, 0);
    crOp.setValueAtTime(CLICK_T + 0.02, 85);
    crOp.setValueAtTime(CLICK_T + 0.45, 0);
    easeAll(crOp, 50, 50);

    // Expandable Drawer Matte (Y: 1388..1814, height 0 -> 426px — leaves full breathing room for Rows 02-04!)
    var drwMatte = makeRectShape(cSite, "Row01_Drawer_Matte", 960, 1601, 1700, 426, 0, COL_WHITE, null, 0);
    drwMatte.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([0, -213]);
    drwMatte.property("ADBE Transform Group").property("ADBE Position").setValue([960, 1388]);
    var dmSc = drwMatte.property("ADBE Transform Group").property("ADBE Scale");
    dmSc.setValueAtTime(CLICK_T + 0.02, [100, 0, 100]);
    dmSc.setValueAtTime(CLICK_T + 0.56, [100, 100, 100]);
    easeKey(dmSc, 1, 0, 20, 0, 86);
    easeKey(dmSc, 2, 0, 86, 0, 20);

    // Drawer Content (masked cleanly by Row01_Drawer_Matte!)
    var drwBrowser = cSite.layers.add(cGroom);
    drwBrowser.name = "Row01_Groomup_Browser";
    drwBrowser.property("ADBE Transform Group").property("ADBE Position").setValue([586, 1598]);
    drwBrowser.property("ADBE Transform Group").property("ADBE Scale").setValue([93, 93, 100]);
    addDropShadow(drwBrowser, "#0F172A", 42, 180, 18, 42);
    drwBrowser.setTrackMatte(drwMatte, TrackMatteType.ALPHA);

    var dCopyText = "Full-stack men's grooming & fashion storefront built for\nsmooth discovery, fast filtering, and reliable checkout.\nEvery layer engineered end to end — UI to database.";
    var drwCopy = makeText(cSite, "Row01_Copy", dCopyText, 978, 1456, 22.5, "#1E2430", F_REG, -8, 34, ParagraphJustification.LEFT_JUSTIFY);
    drwCopy.setTrackMatte(drwMatte, TrackMatteType.ALPHA);

    var bullets = [
        "•  Collections, categories & product detail views",
        "•  React frontend + Spring Boot REST API & MySQL",
        "•  JWT auth, cart state & Razorpay integration",
        "•  Fully responsive desktop & mobile storefront"
    ];
    for (var bu = 0; bu < bullets.length; bu++) {
        var bl = makeText(cSite, "Row01_Bullet_" + bu, bullets[bu], 984, 1588 + bu * 34, 18, "#4B5563", F_REG, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        bl.setTrackMatte(drwMatte, TrackMatteType.ALPHA);
    }

    var drwCta = makeText(cSite, "Row01_CTA", "Explore GroomupApp  →", 978, 1772, 16.5, COL_BLUE, F_SEMI, 10, 0, ParagraphJustification.LEFT_JUSTIFY);
    drwCta.setTrackMatte(drwMatte, TrackMatteType.ALPHA);

    // Rows 02, 03, 04 (push cleanly DOWN by 426px, sleek 100px row height so ALL 4 fit inside 1080p!)
    var pushNull = cSite.layers.addNull();
    pushNull.name = "Rows_2to4_Push_Ctrl";
    var pnPos = pushNull.property("ADBE Transform Group").property("ADBE Position");
    pnPos.setValue([0, 0]);
    pnPos.setValueAtTime(CLICK_T + 0.02, [0, 0]);
    pnPos.setValueAtTime(CLICK_T + 0.56, [0, 426]);
    easeKey(pnPos, 1, 0, 20, 0, 86);
    easeKey(pnPos, 2, 0, 86, 0, 20);

    var otherRows = [
        { num: "02", title: "MenuAR" },
        { num: "03", title: "Hershey's Milkshake" },
        { num: "04", title: "Journey Car Rentals" }
    ];
    for (var or = 0; or < otherRows.length; or++) {
        var baseY = 1388 + or * 96;
        var ln = makeLineShapeSafe(cSite, "Row0" + (or + 2) + "_TopLine", 140, baseY, 1780, baseY, COL_LINE, 1.5);
        var nm = makeText(cSite, "Row0" + (or + 2) + "_Num", otherRows[or].num, 140, baseY + 64, 38, COL_INK, F_LIGHT, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var tt = makeText(cSite, "Row0" + (or + 2) + "_Title", otherRows[or].title, 252, baseY + 66, 44, COL_INK, F_SEMI, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
        var ph = makeRectShape(cSite, "Row0" + (or + 2) + "_PlusH", 1736, baseY + 48, 42, 3.4, 1, COL_BLUE, null, 0);
        var pv = makeRectShape(cSite, "Row0" + (or + 2) + "_PlusV", 1736, baseY + 48, 3.4, 42, 1, COL_BLUE, null, 0);
        ln.parent = pushNull; nm.parent = pushNull; tt.parent = pushNull; ph.parent = pushNull; pv.parent = pushNull;
    }
    var endLn = makeLineShapeSafe(cSite, "Rows_BottomLine", 140, 1388 + 3 * 96, 1780, 1388 + 3 * 96, COL_LINE, 1.5);
    endLn.parent = pushNull;

    // Crisp Vector macOS-style Arrow Cursor (black fill, crisp white stroke, soft shadow)
    // Drawn with tip EXACTLY at local (0, 0) so position keyframes equal exact click point!
    var cursorPts = [
        [0, 0], [0, 34], [8.5, 26.5], [14.5, 39.5],
        [20.5, 36.8], [14.5, 24.0], [25.5, 23.5]
    ];
    var cursor = makePathShape(cSite, "UI_Cursor", 1590, 1520, cursorPts, true, "#0B0D11", COL_WHITE, 2.2);
    addDropShadow(cursor, "#000000", 72, 160, 4, 10);
    var curPos = cursor.property("ADBE Transform Group").property("ADBE Position");
    curPos.setValueAtTime(3.18, [1600, 1500]);
    curPos.setValueAtTime(3.56, [1738, 1332]);
    curPos.setValueAtTime(3.80, [1738, 1332]);
    curPos.setValueAtTime(4.24, [1690, 1388]);
    easeAll(curPos, 78, 78);

    // Tactile click compression at 3.62s!
    var curSc = cursor.property("ADBE Transform Group").property("ADBE Scale");
    curSc.setValueAtTime(3.58, [100, 100, 100]);
    curSc.setValueAtTime(3.62, [82, 82, 100]);
    curSc.setValueAtTime(3.70, [100, 100, 100]);
    easeAll(curSc, 50, 50);

    var curOp = cursor.property("ADBE Transform Group").property("ADBE Opacity");
    curOp.setValueAtTime(3.15, 0);
    curOp.setValueAtTime(3.26, 100);
    curOp.setValueAtTime(4.18, 100);
    curOp.setValueAtTime(4.42, 0);
    easeAll(curOp, 45, 45);
    cursor.motionBlur = true;

    // -------------------------------------------------------------------------
    // MASTER_INTRO_5S (1920x1080, 30fps, 5.00s) — Orchestrates Everything!
    // -------------------------------------------------------------------------
    var cMaster = proj.items.addComp("MASTER_INTRO_5S", W, H, 1, DUR, FPS);
    cMaster.parentFolder = fComps;
    cMaster.bgColor = hexToRgb(COL_BG);
    cMaster.motionBlur = true;
    cMaster.shutterAngle = 180;
    cMaster.samplesPerFrame = 16;

    // Layer: Base background solid
    cMaster.layers.addSolid(hexToRgb(COL_BG), "BG_Base_Gallery", W, H, 1);

    // Layer: PRE_01_LOGO_HOOK (active 0.00s -> 1.56s, whips up cleanly as Hero enters!)
    var lLogo = cMaster.layers.add(cLogo);
    lLogo.name = "SCENE_01A_LOGO_HOOK";
    lLogo.outPoint = 1.62;
    lLogo.motionBlur = true;
    var llPos = lLogo.property("ADBE Transform Group").property("ADBE Position");
    llPos.setValueAtTime(1.26, [960, 540]);
    llPos.setValueAtTime(1.56, [960, -240]);
    easeKey(llPos, 1, 0, 15, 0, 82);
    easeKey(llPos, 2, 0, 80, 0, 20);
    var llOp = lLogo.property("ADBE Transform Group").property("ADBE Opacity");
    llOp.setValueAtTime(1.28, 100);
    llOp.setValueAtTime(1.50, 0);
    easeAll(llOp, 55, 55);
    var llBlur = addDirectionalBlur(lLogo, 0);
    llBlur.property("ADBE Motion Blur-0002").setValueAtTime(1.26, 0);
    llBlur.property("ADBE Motion Blur-0002").setValueAtTime(1.42, 42);
    llBlur.property("ADBE Motion Blur-0002").setValueAtTime(1.56, 0);

    // Layer: PRE_02_PORTFOLIO_SITE (Camera Scroll & Macro Zoom Rig!)
    var lSite = cMaster.layers.add(cSite);
    lSite.name = "SCENE_01B_PORTFOLIO_CAMERA_RIG";
    lSite.inPoint = 1.24;
    lSite.motionBlur = true;
    try { lSite.collapseTransformation = true; } catch (e) {}

    var sAnc = lSite.property("ADBE Transform Group").property("ADBE Anchor Point");
    var sPos = lSite.property("ADBE Transform Group").property("ADBE Position");
    var sSc  = lSite.property("ADBE Transform Group").property("ADBE Scale");

    // Keyframe 1: Enter whip from slightly below (1.26s -> 1.66s)
    sAnc.setValueAtTime(1.26, [960, 320]);
    sPos.setValueAtTime(1.26, [960, 1280]);
    sSc.setValueAtTime(1.26,  [96, 96, 100]);

    // Keyframe 2: Settled crisp Hero framing (1.66s)
    sAnc.setValueAtTime(1.66, [960, 540]);
    sPos.setValueAtTime(1.66, [960, 540]);
    sSc.setValueAtTime(1.66,  [100, 100, 100]);

    // Keyframe 3: Subtle living Hero drift (2.74s)
    sAnc.setValueAtTime(2.74, [960, 526]);
    sPos.setValueAtTime(2.74, [960, 540]);
    sSc.setValueAtTime(2.74,  [102.2, 102.2, 100]);

    // Keyframe 4: Fast vertical whip-scroll down into Selected Work Accordion (3.16s)
    sAnc.setValueAtTime(3.16, [960, 1520]);
    sPos.setValueAtTime(3.16, [960, 540]);
    sSc.setValueAtTime(3.16,  [100, 100, 100]);

    // Keyframe 5: Tight macro zoom straight onto blue '+' button on Row 01 (3.56s)
    sAnc.setValueAtTime(3.56, [1665, 1365]);
    sPos.setValueAtTime(3.56, [1455, 385]);
    sSc.setValueAtTime(3.56,  [230, 230, 100]);

    // Keyframe 6: Subtle breathing hold during click + halftone dot burst (4.26s)
    sAnc.setValueAtTime(4.26, [1645, 1378]);
    sPos.setValueAtTime(4.26, [1445, 388]);
    sSc.setValueAtTime(4.26,  [222, 222, 100]);

    // Keyframe 7: Smooth camera pull-back showing ALL 4 rows cleanly inside 1080p!
    sAnc.setValueAtTime(4.74, [960, 1620]);
    sPos.setValueAtTime(4.74, [960, 560]);
    sSc.setValueAtTime(4.74,  [100, 100, 100]);

    sAnc.setValueAtTime(5.00, [960, 1630]);
    sPos.setValueAtTime(5.00, [960, 560]);
    sSc.setValueAtTime(5.00,  [101.0, 101.0, 100]);

    // Graph Editor style easing for buttery agency inertia!
    easeKey(sAnc, 1, 0, 15, 0, 86);
    easeKey(sAnc, 2, 0, 84, 0, 35);
    easeKey(sAnc, 3, 0, 40, 0, 82);
    easeKey(sAnc, 4, 0, 55, 0, 55);
    easeKey(sAnc, 5, 0, 84, 0, 35);
    easeKey(sAnc, 6, 0, 35, 0, 82);
    easeKey(sAnc, 7, 0, 85, 0, 35);
    easeKey(sAnc, 8, 0, 35, 0, 35);

    easeKey(sPos, 1, 0, 15, 0, 86);
    easeKey(sPos, 2, 0, 84, 0, 35);
    easeKey(sPos, 3, 0, 40, 0, 82);
    easeKey(sPos, 4, 0, 55, 0, 55);
    easeKey(sPos, 5, 0, 84, 0, 35);
    easeKey(sPos, 6, 0, 35, 0, 82);
    easeKey(sPos, 7, 0, 85, 0, 35);
    easeKey(sPos, 8, 0, 35, 0, 35);

    easeKey(sSc, 1, 0, 15, 0, 86);
    easeKey(sSc, 2, 0, 84, 0, 35);
    easeKey(sSc, 3, 0, 40, 0, 82);
    easeKey(sSc, 4, 0, 55, 0, 55);
    easeKey(sSc, 5, 0, 84, 0, 35);
    easeKey(sSc, 6, 0, 35, 0, 82);
    easeKey(sSc, 7, 0, 85, 0, 35);
    easeKey(sSc, 8, 0, 35, 0, 35);

    // Real velocity-matched vertical Directional Blur on whip transitions!
    var sBlur = addDirectionalBlur(lSite, 0);
    var sbAmt = sBlur.property("ADBE Motion Blur-0002");
    sbAmt.setValueAtTime(1.26, 30);
    sbAmt.setValueAtTime(1.48, 12);
    sbAmt.setValueAtTime(1.66, 0);
    sbAmt.setValueAtTime(2.74, 0);
    sbAmt.setValueAtTime(2.94, 34);
    sbAmt.setValueAtTime(3.16, 12);
    sbAmt.setValueAtTime(3.52, 0);
    sbAmt.setValueAtTime(4.28, 0);
    sbAmt.setValueAtTime(4.48, 28);
    sbAmt.setValueAtTime(4.74, 0);

    // Subtle crisp fade-in on entry whip
    var sOp = lSite.property("ADBE Transform Group").property("ADBE Opacity");
    sOp.setValueAtTime(1.24, 0);
    sOp.setValueAtTime(1.38, 100);
    easeAll(sOp, 50, 50);

    // Sticky Minimalist Top Navigation HUD (fades cleanly out during tight '+' zoom & returns on pullback!)
    var navNull = cMaster.layers.addNull();
    navNull.name = "Sticky_Nav_Ctrl";
    navNull.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0]);
    var navBg = makeRectShape(cMaster, "Nav_Bar_BG", 960, 40, W, 80, 0, COL_WHITE, null, 0);
    var navRule = makeLineShapeSafe(cMaster, "Nav_Bar_Rule", 0, 80, W, 80, "#E5E9F0", 1.2);
    var navK = addKMonogram(cMaster, "NavK", 156, 40, 26, COL_INK, null);
    var navWord = makeText(cMaster, "Nav_Wordmark", "KISHORE", 178, 46, 18, COL_INK, F_BOLD, 60, 0, ParagraphJustification.LEFT_JUSTIFY);
    var navLinks = makeText(cMaster, "Nav_Links", "Projects        Stack        About        Contact", 960, 45, 14.5, "#374151", F_SEMI, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
    var navCtaBg = makeRectShape(cMaster, "Nav_CTA_BG", 1712, 40, 136, 40, 8, COL_BLUE, null, 0);
    var navCtaTx = makeText(cMaster, "Nav_CTA_Tx", "Let's talk", 1712, 45, 14, COL_WHITE, F_SEMI, 10, 0, ParagraphJustification.CENTER_JUSTIFY);

    var navItems = [navBg, navRule, navK.stem, navK.upper, navK.lower, navWord, navLinks, navCtaBg, navCtaTx];
    for (var ni = 0; ni < navItems.length; ni++) {
        navItems[ni].parent = navNull;
        var nop = navItems[ni].property("ADBE Transform Group").property("ADBE Opacity");
        nop.setValueAtTime(1.42, 0);
        nop.setValueAtTime(1.66, ni === 0 ? 96 : 100);
        nop.setValueAtTime(3.16, ni === 0 ? 96 : 100);
        nop.setValueAtTime(3.38, 0);
        nop.setValueAtTime(4.48, 0);
        nop.setValueAtTime(4.74, ni === 0 ? 96 : 100);
        easeAll(nop, 55, 55);
    }

    // Subtle global cinema polish: micro vignette border frame
    var vigLayer = cMaster.layers.addSolid([0, 0, 0], "Polish_Subtle_Glow_Tint", W, H, 1);
    vigLayer.adjustmentLayer = true;
    try {
        var lum = vigLayer.property("ADBE Effect Parade").addProperty("ADBE Brightness & Contrast 2");
        lum.property("ADBE Brightness & Contrast 2-0002").setValue(6); // Crisp micro contrast punch
    } catch (e) {}

    // Stereo Sound Design Audio Track synced natively in Timeline!
    var audLayer = cMaster.layers.add(wavSfx);
    audLayer.name = "AUDIO_Intro_SFX_Stereo";
    audLayer.audioEnabled = true;

    // Work Area & Render Queue Setup (Native H.264 MP4 @ 15 Mbps, Rec.709)
    cMaster.workAreaStart = 0;
    cMaster.workAreaDuration = DUR;

    var rq = proj.renderQueue.items.add(cMaster);
    var om = rq.outputModule(1);
    try {
        om.applyTemplate("H.264 - Match Render Settings - 15 Mbps");
    } catch (e) {
        om.applyTemplate("High Quality");
    }
    om.file = new File(EXPORT_MP4);

    // Open MASTER_INTRO_5S in Viewer
    try { cMaster.openInViewer(); } catch (e) {}

    // Save Editable After Effects Project
    proj.save(new File(SAVE_AEP));

    app.endUndoGroup();
    } catch (err) {
        try {
            var ec = app.project.items.addComp("BUILD_ERR_L" + err.line, 320, 180, 1, 1, 30);
            ec.comment = err.toString();
            var em = err.message.replace(/[^a-zA-Z0-9_]/g, "_").substring(0, 40);
            app.project.save(new File(AE_DIR + "/previews/BUILD_ERROR_L" + err.line + "_" + em + ".aep"));
        } catch (e2) {}
    }
})();
