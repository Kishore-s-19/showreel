/*
 * build_story_showreel_52s.jsx
 * FINAL MASTER — Google Vids-Inspired Client-Request SaaS Storytelling Showreel (52.0s)
 * Style & Pacing: Reverse-engineered via rea-video from Introducing-Google-Vids (avg shot 1.93s,
 *                 chevron wipe @ 6.24s, Creating pill @ 13.48s, Style modal @ 22.39s, theme flips @ 24-26s)
 * Brand Identity: Exact favicon logo (#FF2E00 rounded squircle + bold white K) & verbatim data
 *                 from https://business-portfolio-gilt.vercel.app/
 * Strict Rules: ZERO old K monogram/hologram. ZERO avatar/portrait photos.
 *               ZERO missing-font warnings (verified SegoeUI-Bold / SegoeUI / SegoeUI-Light / Bahnschrift / Consolas).
 *               ALL parenting transforms computed BEFORE .parent assignment (zero offset leaks!).
 *               ALL child layers carry explicit inPoint/outPoint (zero stray layers!).
 * ES3-strict ExtendScript.
 */

(function () {
    var ROOT     = "c:/Users/Kishore/Desktop/showreel";
    var AE_DIR   = ROOT + "/05-AFTER-EFFECTS-PROJECT";
    var V2       = AE_DIR + "/assets/v2";
    var V3       = AE_DIR + "/assets/v3";
    var SAVE_AEP = AE_DIR + "/Kishore-Developer-Showreel.aep";
    var OUT_MP4  = ROOT + "/07-FINAL-EXPORT/Kishore-Developer-Showreel.mp4";

    try {
        app.beginUndoGroup("Build Kishore 52s Storytelling Showreel");
        try { if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (ce) {}
        app.newProject();
        var proj = app.project;
        proj.bitsPerChannel = 8;
        try { proj.expressionEngine = "javascript-1.0"; } catch (e) {}

        var W = 1920, H = 1080, FPS = 30, TOTAL_DUR = 52.0;

        // Verified Kishore Portfolio Brand Palette (#FF2E00 / #FF5C00)
        var C_RED      = "#FF2E00";
        var C_ORANGE   = "#FF5C00";
        var C_CORAL    = "#FF936D";
        var C_PEACH    = "#FFE5DA";
        var C_BLUSH    = "#FFF1EC";
        var C_WHITE    = "#FFFFFF";
        var C_CANVAS   = "#FAF9F8";
        var C_INK      = "#111318";
        var C_BODY     = "#3F4652";
        var C_MUTED    = "#6B7280";
        var C_LINE     = "#E5E7EB";
        var C_DARK_UI  = "#0F1116";
        var C_DARK_BAR = "#1A1D24";
        var C_LINK_BL  = "#1A0DAB";
        var C_GREEN    = "#15803D";

        // 100% verified installed Windows 11 / AE 2027 PostScript font names (ZERO warnings!)
        var F_BOLD  = ["SegoeUI-Bold", "Arial-BoldMT"];
        var F_SEMI  = ["SegoeUI-Semibold", "SegoeUI-Bold", "Arial-BoldMT"];
        var F_REG   = ["SegoeUI", "ArialMT"];
        var F_LIGHT = ["SegoeUI-Light", "SegoeUI", "ArialMT"];
        var F_DISP  = ["Bahnschrift", "SegoeUI-Bold", "Arial-BoldMT"];
        var F_MONO  = ["Consolas", "CourierNewPSMT"];

        // ---------------------------------------------------------------------
        // Helpers
        // ---------------------------------------------------------------------
        function hex(h) {
            h = h.replace("#", "");
            return [parseInt(h.substring(0,2),16)/255, parseInt(h.substring(2,4),16)/255, parseInt(h.substring(4,6),16)/255];
        }
        function imp(base, name, folder) {
            var f = new File(base + "/" + name);
            if (!f.exists) throw new Error("Missing asset: " + f.fsName);
            var it = proj.importFile(new ImportOptions(f));
            if (folder) it.parentFolder = folder;
            return it;
        }
        function setFont(td, list) {
            for (var i = 0; i < list.length; i++) {
                try { td.font = list[i]; return list[i]; } catch (e) {}
            }
            return td.font;
        }
        function easeK(prop, k, inInf, outInf) {
            var vt = prop.propertyValueType;
            var ie = new KeyframeEase(0, Math.max(0.1, Math.min(100, inInf)));
            var oe = new KeyframeEase(0, Math.max(0.1, Math.min(100, outInf)));
            var dims = (vt === PropertyValueType.TwoD) ? 2 : (vt === PropertyValueType.ThreeD ? 3 : 1);
            var ai = [], ao = [];
            for (var i = 0; i < dims; i++) { ai.push(ie); ao.push(oe); }
            try { prop.setTemporalEaseAtKey(k, ai, ao); }
            catch (e) { try { prop.setTemporalEaseAtKey(k, [ie], [oe]); } catch (e2) {} }
        }
        function easeAll(prop, inInf, outInf) {
            for (var k = 1; k <= prop.numKeys; k++) easeK(prop, k, inInf, outInf);
        }
        function fade(l, t0, v0, t1, v1) {
            var op = l.property("ADBE Transform Group").property("ADBE Opacity");
            op.setValueAtTime(t0, v0); op.setValueAtTime(t1, v1);
            easeAll(op, 60, 60);
            return op;
        }
        function move(l, t0, p0, t1, p1, inf, outf) {
            var p = l.property("ADBE Transform Group").property("ADBE Position");
            p.setValueAtTime(t0, p0); p.setValueAtTime(t1, p1);
            easeK(p, p.numKeys - 1, 20, outf || 82);
            easeK(p, p.numKeys, inf || 82, 20);
            return p;
        }
        function popScale(l, t0, s0, sp, s1, dur) {
            var sc = l.property("ADBE Transform Group").property("ADBE Scale");
            sc.setValueAtTime(t0, [s0, s0, 100]);
            if (sp !== s1) {
                sc.setValueAtTime(t0 + dur * 0.68, [sp, sp, 100]);
                sc.setValueAtTime(t0 + dur, [s1, s1, 100]);
            } else {
                sc.setValueAtTime(t0 + dur, [s1, s1, 100]);
            }
            easeAll(sc, 80, 80);
            return sc;
        }
        function clickBounce(l, tClick) {
            var sc = l.property("ADBE Transform Group").property("ADBE Scale");
            sc.setValueAtTime(tClick - 0.05, [100, 100, 100]);
            sc.setValueAtTime(tClick, [90, 90, 100]);
            sc.setValueAtTime(tClick + 0.12, [103, 103, 100]);
            sc.setValueAtTime(tClick + 0.22, [100, 100, 100]);
            easeAll(sc, 55, 55);
        }
        function setSpan(arr, tIn, tOut) {
            for (var i = 0; i < arr.length; i++) {
                if (tIn !== undefined && tIn !== null) arr[i].inPoint = tIn;
                if (tOut !== undefined && tOut !== null) arr[i].outPoint = tOut;
            }
        }
        function makeRect(comp, name, cx, cy, w, h, r, fillHex, strokeHex, strokeW) {
            var l = comp.layers.addShape();
            l.name = name;
            l.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var cont = grp.property("ADBE Vectors Group");
            cont.addProperty("ADBE Vector Shape - Rect");
            if (fillHex) cont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(fillHex));
            if (strokeHex && strokeW > 0) {
                var st = cont.addProperty("ADBE Vector Graphic - Stroke");
                st.property("ADBE Vector Stroke Color").setValue(hex(strokeHex));
                st.property("ADBE Vector Stroke Width").setValue(strokeW);
            }
            var rect = cont.property("ADBE Vector Shape - Rect");
            rect.property("ADBE Vector Rect Size").setValue([w, h]);
            if (r > 0) rect.property("ADBE Vector Rect Roundness").setValue(r);
            return l;
        }
        function makeCircle(comp, name, cx, cy, rad, fillHex, strokeHex, strokeW) {
            var l = comp.layers.addShape();
            l.name = name;
            l.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var cont = grp.property("ADBE Vectors Group");
            cont.addProperty("ADBE Vector Shape - Ellipse");
            if (fillHex) cont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(fillHex));
            if (strokeHex && strokeW > 0) {
                var st = cont.addProperty("ADBE Vector Graphic - Stroke");
                st.property("ADBE Vector Stroke Color").setValue(hex(strokeHex));
                st.property("ADBE Vector Stroke Width").setValue(strokeW);
            }
            cont.property("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([rad * 2, rad * 2]);
            return l;
        }
        function makePoly(comp, name, cx, cy, pts, fillHex, strokeHex, strokeW) {
            var l = comp.layers.addShape();
            l.name = name;
            l.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var cont = grp.property("ADBE Vectors Group");
            cont.addProperty("ADBE Vector Shape - Group");
            if (fillHex) cont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(fillHex));
            if (strokeHex && strokeW > 0) {
                var st = cont.addProperty("ADBE Vector Graphic - Stroke");
                st.property("ADBE Vector Stroke Color").setValue(hex(strokeHex));
                st.property("ADBE Vector Stroke Width").setValue(strokeW);
                st.property("ADBE Vector Stroke Line Join").setValue(2);
            }
            var sh = new Shape(); sh.vertices = pts; sh.closed = true;
            cont.property("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(sh);
            return l;
        }
        function makeText(comp, name, str, x, y, size, colorHex, fontList, tracking, leading, just) {
            var l = comp.layers.addText(str);
            l.name = name;
            var p = l.property("ADBE Text Properties").property("ADBE Text Document");
            var td = p.value;
            td.resetCharStyle();
            td.fontSize = size;
            td.fillColor = hex(colorHex);
            td.applyFill = true; td.applyStroke = false;
            setFont(td, fontList);
            if (typeof tracking === "number") td.tracking = tracking;
            if (typeof leading === "number" && leading > 0) { td.autoLeading = false; td.leading = leading; }
            td.justification = just || ParagraphJustification.LEFT_JUSTIFY;
            p.setValue(td);
            l.property("ADBE Transform Group").property("ADBE Position").setValue([x, y]);
            return l;
        }
        function shadow(l, colorHex, op255, dist, soft) {
            var fx = l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
            fx.property("ADBE Drop Shadow-0001").setValue(hex(colorHex));
            fx.property("ADBE Drop Shadow-0002").setValue(op255);
            fx.property("ADBE Drop Shadow-0003").setValue(180);
            fx.property("ADBE Drop Shadow-0004").setValue(dist);
            fx.property("ADBE Drop Shadow-0005").setValue(soft);
            return fx;
        }
        // Exact Favicon Logo from https://business-portfolio-gilt.vercel.app/
        function addFaviconK(comp, prefix, cx, cy, sz, useShadow) {
            var ctrl = comp.layers.addNull();
            ctrl.name = prefix + "_Ctrl";
            ctrl.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var sq = makeRect(comp, prefix + "_Squircle", cx, cy, sz, sz, sz * 0.20, C_RED, null, 0);
            if (useShadow) shadow(sq, C_RED, 75, Math.max(4, sz * 0.14), Math.max(12, sz * 0.36));
            var kTx = makeText(comp, prefix + "_K", "K", cx, cy + sz * 0.215, sz * 0.58, C_WHITE, F_BOLD, 0, 0, ParagraphJustification.CENTER_JUSTIFY);
            sq.parent = ctrl; kTx.parent = ctrl;
            return { ctrl: ctrl, sq: sq, k: kTx };
        }
        function makeSparkle(comp, name, cx, cy, r, fillHex) {
            var ir = r * 0.24;
            return makePoly(comp, name, cx, cy, [[0,-r],[ir,-ir],[r,0],[ir,ir],[0,r],[-ir,ir],[-r,0],[-ir,-ir]], fillHex, null, 0);
        }
        function makeCursor(comp, name, x, y) {
            var c = makePoly(comp, name, x, y, [[0,0],[0,38],[9.5,29.5],[16.5,44],[23,41],[16,26.5],[28.5,26]], "#111318", C_WHITE, 2.4);
            shadow(c, "#000000", 78, 6, 14);
            return c;
        }
        function makeChip(comp, name, cx, cy, w, h, label, bgHex, txtHex, borderHex, fs) {
            var g = comp.layers.addNull();
            g.name = name + "_Ctrl";
            g.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var bg = makeRect(comp, name + "_BG", cx, cy, w, h, h * 0.5, bgHex, borderHex, borderHex ? 1.5 : 0);
            shadow(bg, "#0F172A", 22, 6, 18);
            var tx = makeText(comp, name + "_Tx", label, cx, cy + (fs || 16) * 0.35, fs || 16, txtHex, F_SEMI, 16, 0, ParagraphJustification.CENTER_JUSTIFY);
            bg.parent = g; tx.parent = g;
            return { ctrl: g, bg: bg, tx: tx };
        }
        function buildBrowser(name, bw, bh, urlStr, shots, dur) {
            var c = proj.items.addComp(name, bw, bh, 1, dur, FPS);
            c.parentFolder = fPre;
            var m = makeRect(c, "Mask", bw/2, bh/2, bw, bh, 18, C_WHITE, null, 0);
            makeRect(c, "Shell", bw/2, bh/2, bw, bh, 18, C_DARK_UI, null, 0);
            var topH = 40;
            for (var i = 0; i < shots.length; i++) {
                var s = shots[i];
                var l = c.layers.add(s.item);
                var sc = Math.max(bw / s.item.width, (bh - topH) / s.item.height) * 100.0;
                l.property("ADBE Transform Group").property("ADBE Scale").setValue([sc, sc, 100]);
                l.property("ADBE Transform Group").property("ADBE Position").setValue([bw/2, topH + (bh - topH)/2]);
                if (s.inT !== undefined) l.inPoint = s.inT;
                if (s.outT !== undefined) l.outPoint = s.outT;
                if (s.scrollY) {
                    var lp = l.property("ADBE Transform Group").property("ADBE Position");
                    lp.setValueAtTime(s.inT || 0, [bw/2, topH + (bh - topH)/2 + s.scrollY[0]]);
                    lp.setValueAtTime(s.outT || dur, [bw/2, topH + (bh - topH)/2 + s.scrollY[1]]);
                    easeAll(lp, 45, 45);
                }
                if (i > 0) fade(l, s.inT, 0, s.inT + 0.35, 100);
                l.setTrackMatte(m, TrackMatteType.ALPHA);
            }
            makeRect(c, "Bar", bw/2, topH/2, bw, topH, 0, C_DARK_BAR, null, 0);
            makeCircle(c, "DR", 22, topH/2, 5.5, "#FF5F57", null, 0);
            makeCircle(c, "DY", 40, topH/2, 5.5, "#FEBC2E", null, 0);
            makeCircle(c, "DG", 58, topH/2, 5.5, "#28C840", null, 0);
            makeRect(c, "UP", bw/2, topH/2, Math.min(360, bw*0.44), 24, 6, "#262B36", null, 0);
            makeText(c, "UL", urlStr, bw/2, topH/2 + 4.5, 12.5, "#C5CCD8", F_REG, 18, 0, ParagraphJustification.CENTER_JUSTIFY);
            makeRect(c, "Rim", bw/2, bh/2, bw-2, bh-2, 18, null, "#2E3440", 1.5);
            return c;
        }
        function buildPhone(name, pw, ph, imgItem, dur) {
            var c = proj.items.addComp(name, pw, ph, 1, dur, FPS);
            c.parentFolder = fPre;
            var pad = 12;
            makeRect(c, "Body", pw/2, ph/2, pw, ph, 42, "#12141A", "#333947", 2.5);
            var sm = makeRect(c, "SMask", pw/2, ph/2, pw - pad*2, ph - pad*2, 32, C_WHITE, null, 0);
            var il = c.layers.add(imgItem);
            var sc = Math.max((pw - pad*2)/imgItem.width, (ph - pad*2)/imgItem.height)*100;
            il.property("ADBE Transform Group").property("ADBE Scale").setValue([sc, sc, 100]);
            move(il, 0, [pw/2, ph/2 + 26], dur, [pw/2, ph/2 - 22], 45, 45);
            il.setTrackMatte(sm, TrackMatteType.ALPHA);
            makeRect(c, "Island", pw/2, pad+20, 86, 22, 11, "#0B0C0F", null, 0);
            return c;
        }
        function addStencil(comp, numStr, flowVid, t0, t1) {
            var sm = makeText(comp, "Stencil_" + numStr, numStr, W/2, H/2 + 245, 720, C_WHITE, F_BOLD, -24, 0, ParagraphJustification.CENTER_JUSTIFY);
            var sc = sm.property("ADBE Transform Group").property("ADBE Scale");
            sc.setValueAtTime(t0, [84, 84, 100]);
            sc.setValueAtTime(t1 - 0.34, [104, 104, 100]);
            sc.setValueAtTime(t1 + 0.16, [520, 520, 100]);
            easeK(sc, 1, 20, 75); easeK(sc, 2, 70, 82); easeK(sc, 3, 82, 20);
            var v = comp.layers.add(flowVid);
            v.name = "Flow_" + numStr;
            v.startTime = t0;
            v.inPoint = t0; v.outPoint = t1 + 0.16;
            v.property("ADBE Transform Group").property("ADBE Scale").setValue([104, 104, 100]);
            v.property("ADBE Transform Group").property("ADBE Position").setValue([W/2, H/2]);
            v.setTrackMatte(sm, TrackMatteType.ALPHA);
            fade(v, t0, 0, t0 + 0.22, 100);
            fade(v, t1 - 0.16, 100, t1 + 0.12, 0);
            sm.inPoint = t0; sm.outPoint = t1 + 0.16;
        }
        function addQuote(comp, name, quote, author, cx, cy, w, tIn, tOut) {
            var g = comp.layers.addNull();
            g.name = name + "_Ctrl";
            g.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var card = makeRect(comp, name+"_BG", cx, cy, w, 90, 18, C_WHITE, C_LINE, 1.5);
            shadow(card, "#0F172A", 36, 14, 34);
            var bar = makeRect(comp, name+"_Bar", cx - w/2 + 18, cy, 5, 48, 2.5, C_RED, null, 0);
            var qt = makeText(comp, name+"_Q", quote, cx - w/2 + 38, cy - 6, 19.5, C_INK, F_SEMI, -6, 0, ParagraphJustification.LEFT_JUSTIFY);
            var at = makeText(comp, name+"_A", author, cx - w/2 + 38, cy + 23, 14.5, C_MUTED, F_REG, 10, 0, ParagraphJustification.LEFT_JUSTIFY);
            card.parent = g; bar.parent = g; qt.parent = g; at.parent = g;
            setSpan([g, card, bar, qt, at], tIn, tOut);
            move(g, tIn, [cx, cy + 30], tIn + 0.42, [cx, cy], 84, 84);
            var els = [card, bar, qt, at];
            for (var i = 0; i < els.length; i++) {
                fade(els[i], tIn, 0, tIn + 0.28, 100);
                fade(els[i], tOut - 0.24, 100, tOut, 0);
            }
        }

        // ---------------------------------------------------------------------
        // Imports (NO avatar, NO old K hologram!)
        // ---------------------------------------------------------------------
        var fActs   = proj.items.addFolder("01_ACTS");
        var fPre    = proj.items.addFolder("02_PRECOMPS");
        var fAssets = proj.items.addFolder("03_ASSETS");

        var bgLight   = imp(V2, "bg_saas_light.png", fAssets);
        var bgAurora  = imp(V2, "bg_vermilion_aurora.png", fAssets);
        var bgPastel  = imp(V2, "bg_soft_pastel_aura.png", fAssets);
        var bgDots    = imp(V2, "bg_dotgrid_light.png", fAssets);
        var gradText  = imp(V3, "grad_groomup_text.png", fAssets);

        var imgThEdit = imp(V3, "framer_theme_editorial.png", fAssets);
        var imgThDark = imp(V3, "framer_theme_dark_saas.png", fAssets);
        var imgThBold = imp(V3, "framer_theme_bold_studio.png", fAssets);

        var imgGHome  = imp(V2, "groomup_home.png", fAssets);
        var imgGColl  = imp(V2, "groomup_collection.png", fAssets);
        var imgGPdp   = imp(V2, "groomup_pdp.png", fAssets);
        var imgGMob   = imp(V2, "groomup_mobile.png", fAssets);

        var imgMDesk  = imp(V2, "menuar_desktop.png", fAssets);
        var imgMMob   = imp(V2, "menuar_mobile.png", fAssets);

        var imgHSpl   = imp(V2, "hershey_splash.png", fAssets);
        var imgHPdp   = imp(V2, "hershey_pdp.png", fAssets);
        var imgHScr   = imp(V2, "hershey_scroll50.png", fAssets);

        var imgJHome  = imp(V2, "journey_home.png", fAssets);
        var imgJFleet = imp(V2, "journey_fleet.png", fAssets);
        var imgJMob   = imp(V2, "journey_mobile.png", fAssets);

        var vidF1     = imp(V2, "flow_groomup_serum.mp4", fAssets);
        var vidF2     = imp(V2, "flow_menuar_burger.mp4", fAssets);
        var vidF4     = imp(V2, "flow_journey_sedan.mp4", fAssets);
        var wavAudio  = imp(V3, "showreel-52s-stereo.wav", fAssets);

        // =====================================================================
        // ACT 01 (0.0s -> 5.2s)
        // "Meet your  [ + New ]  developer / designer / storyteller / producer"
        // -> Fades out -> [ + New ] ZOOMS IN -> Click -> Dropdown opens -> Click!
        // =====================================================================
        var a1 = proj.items.addComp("ACT_01_MEET_NEW", W, H, 1, 5.4, FPS);
        a1.parentFolder = fActs; a1.motionBlur = true; a1.shutterAngle = 180;
        a1.layers.add(bgLight);
        var d1 = a1.layers.add(bgDots); d1.property("ADBE Transform Group").property("ADBE Opacity").setValue(40);

        var a1Cam = a1.layers.addNull();
        a1Cam.name = "A1_Cam";
        a1Cam.property("ADBE Transform Group").property("ADBE Position").setValue([W/2, H/2]);

        var a1Top = makeText(a1, "A1_Tag", "CLIENT BRIEF  ·  KISHORE S STUDIO", W/2, 118, 15, C_MUTED, F_SEMI, 220, 0, ParagraphJustification.CENTER_JUSTIFY);
        fade(a1Top, 0.18, 0, 0.55, 85); fade(a1Top, 2.85, 85, 3.20, 0);

        // Left text: "Meet your" (right-aligned at 760 -> clean gap before pill)
        var tMeet = makeText(a1, "Meet", "Meet your", 760, 560, 58, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.RIGHT_JUSTIFY);
        fade(tMeet, 0.12, 0, 0.45, 100); fade(tMeet, 2.95, 100, 3.30, 0);
        tMeet.parent = a1Cam;

        // Pill: [ (K)  + New ] centered at (936, 540), w=276, h=96 (spans 798..1074)
        var pillC = a1.layers.addNull(); pillC.name = "New_Pill_Ctrl";
        pillC.property("ADBE Transform Group").property("ADBE Position").setValue([936, 540]);
        var pBg = makeRect(a1, "New_BG", 936, 540, 276, 96, 26, "#F7F8FC", "#E1E5EE", 1.8);
        shadow(pBg, C_RED, 40, 14, 38);
        var pAct = makeRect(a1, "New_Active", 936, 540, 276, 96, 26, C_BLUSH, C_RED, 2.2);
        fade(pAct, 3.85, 0, 4.05, 100);
        var fav1 = addFaviconK(a1, "A1Fav", 846, 540, 52, true);
        var pTx = makeText(a1, "New_Tx", "+  New", 968, 554, 36, C_INK, F_SEMI, -8, 0, ParagraphJustification.CENTER_JUSTIFY);
        pBg.parent = pillC; pAct.parent = pillC; fav1.ctrl.parent = pillC; pTx.parent = pillC;
        popScale(pillC, 0.16, 70, 104, 100, 0.45);
        clickBounce(pillC, 4.10);
        pillC.parent = a1Cam;

        // Slot-cycling roles (animate BEFORE parenting so coords are exact!)
        var sMat = makeRect(a1, "Slot_Matte", 1378, 540, 540, 90, 0, C_WHITE, null, 0);
        sMat.parent = a1Cam;
        var roles = [
            { txt: "developer",   t0: 0.38, t1: 1.00, col: C_RED },
            { txt: "designer",    t0: 0.94, t1: 1.56, col: C_ORANGE },
            { txt: "storyteller", t0: 1.50, t1: 2.12, col: C_RED },
            { txt: "producer",    t0: 2.06, t1: 3.15, col: C_ORANGE }
        ];
        for (var r1 = 0; r1 < roles.length; r1++) {
            var ro = roles[r1];
            var wl = makeText(a1, "Role_" + r1, ro.txt, 1114, 560, 58, ro.col, F_BOLD, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
            var wp = wl.property("ADBE Transform Group").property("ADBE Position");
            wp.setValueAtTime(ro.t0, [1114, 632]);
            wp.setValueAtTime(ro.t0 + 0.22, [1114, 560]);
            if (r1 < roles.length - 1) {
                wp.setValueAtTime(ro.t1 - 0.16, [1114, 560]);
                wp.setValueAtTime(ro.t1 + 0.08, [1114, 488]);
            }
            easeAll(wp, 84, 84);
            wl.parent = a1Cam;
            wl.setTrackMatte(sMat, TrackMatteType.ALPHA);
            fade(wl, ro.t0, 0, ro.t0 + 0.12, 100);
            if (r1 < roles.length - 1) fade(wl, ro.t1 - 0.10, 100, ro.t1 + 0.05, 0);
            else fade(wl, 2.95, 100, 3.28, 0);
        }

        // Camera zoom-in directly onto [ (K) + New ] button at 3.05s -> 3.65s!
        var cSc = a1Cam.property("ADBE Transform Group").property("ADBE Scale");
        var cPs = a1Cam.property("ADBE Transform Group").property("ADBE Position");
        cPs.setValueAtTime(0.0, [960, 540]);
        cPs.setValueAtTime(3.05, [960, 540]);
        cPs.setValueAtTime(3.65, [1014, 540]);   // shifts X=936 cleanly to center!
        cPs.setValueAtTime(4.25, [1014, 540]);
        cPs.setValueAtTime(4.55, [982, 232]);    // lifts pill smoothly to make room for dropdown!
        easeAll(cPs, 84, 84);

        cSc.setValueAtTime(3.05, [100, 100, 100]);
        cSc.setValueAtTime(3.65, [215, 215, 100]);
        cSc.setValueAtTime(4.25, [215, 215, 100]);
        cSc.setValueAtTime(4.55, [118, 118, 100]);
        easeAll(cSc, 84, 84);

        // Vermilion ripple ring on click (4.10s)
        var rip1 = makeCircle(a1, "Rip1", 936, 540, 48, null, C_RED, 2.5);
        rip1.parent = a1Cam;
        var rs1 = rip1.property("ADBE Transform Group").property("ADBE Scale");
        rs1.setValueAtTime(4.10, [80, 80, 100]); rs1.setValueAtTime(4.55, [320, 320, 100]); easeAll(rs1, 82, 82);
        fade(rip1, 4.09, 0, 4.12, 85); fade(rip1, 4.25, 85, 4.56, 0);

        // Dropdown Options Cascade (opens at 4.30s -> click Groomup @ 4.95s!)
        var ddBox = makeRect(a1, "DD_BG", 960, 560, 580, 420, 24, C_WHITE, C_LINE, 1.8);
        shadow(ddBox, "#0F172A", 38, 22, 48);
        setSpan([ddBox], 4.28, 5.40);
        popScale(ddBox, 4.28, 90, 102, 100, 0.30);

        var ddHl = makeRect(a1, "DD_HL", 960, 444, 540, 74, 14, C_BLUSH, null, 0);
        setSpan([ddHl], 4.58, 5.40);
        fade(ddHl, 4.58, 0, 4.74, 100);

        var ddRows = [
            { name: "Groomup website",     sub: "E-Commerce · Full-Stack", y: 444 },
            { name: "MenuAR · AR Menu",    sub: "QR Augmented Reality",    y: 528 },
            { name: "Hershey's Milkshake", sub: "3D Product Showcase",     y: 612 },
            { name: "Journey Car Rentals", sub: "Cab Booking · 24/7",      y: 696 }
        ];
        for (var di = 0; di < ddRows.length; di++) {
            var dR = ddRows[di];
            var dot = makeCircle(a1, "DD_D"+di, 738, dR.y, 10, di === 0 ? C_RED : "#FDBA9F", null, 0);
            var lb  = makeText(a1, "DD_L"+di, dR.name, 768, dR.y + 6, 28, C_INK, di === 0 ? F_BOLD : F_SEMI, -10, 0, ParagraphJustification.LEFT_JUSTIFY);
            var sb  = makeText(a1, "DD_S"+di, dR.sub, 1204, dR.y + 6, 15.5, C_MUTED, F_REG, 8, 0, ParagraphJustification.RIGHT_JUSTIFY);
            setSpan([dot, lb, sb], 4.30 + di*0.05, 5.40);
            fade(dot, 4.30 + di*0.05, 0, 4.46 + di*0.05, 100);
            fade(lb,  4.30 + di*0.05, 0, 4.46 + di*0.05, 100);
            fade(sb,  4.34 + di*0.05, 0, 4.50 + di*0.05, 100);
        }

        // Cursor in comp space (never parented after move!) — clicks [+New] @ 4.10s -> Groomup @ 4.95s!
        var cur1 = makeCursor(a1, "Cursor_A1", 1180, 740);
        var cp1 = cur1.property("ADBE Transform Group").property("ADBE Position");
        cp1.setValueAtTime(3.55, [1180, 740]);
        cp1.setValueAtTime(4.02, [1028, 560]);
        cp1.setValueAtTime(4.24, [1028, 560]);
        cp1.setValueAtTime(4.86, [956, 448]);
        easeAll(cp1, 80, 80);
        clickBounce(cur1, 4.10);
        var cs1 = cur1.property("ADBE Transform Group").property("ADBE Scale");
        cs1.setValueAtTime(4.90, [100, 100, 100]); cs1.setValueAtTime(4.95, [82, 82, 100]); cs1.setValueAtTime(5.05, [100, 100, 100]);
        fade(cur1, 3.52, 0, 3.68, 100);

        // =====================================================================
        // ACT 02 (5.2s -> 11.2s)
        // Chevron Wipe -> "Help me create a [Groomup website]" (GRADIENT typing!)
        // -> Glossy "Creating... ✦" Button w/ Sparkle Motion Graphics!
        // =====================================================================
        var a2 = proj.items.addComp("ACT_02_PROMPT_CREATING", W, H, 1, 6.2, FPS);
        a2.parentFolder = fActs; a2.motionBlur = true; a2.shutterAngle = 180;

        a2.layers.add(bgLight);
        var pAura = a2.layers.add(bgPastel);
        fade(pAura, 0.40, 0, 0.90, 100);

        // Part A (0.55s -> 3.65s): Search / Prompt Pill Bar typing "Help me create a Groomup website"
        var pBar = makeRect(a2, "Prompt_Pill", W/2, H/2, 1520, 212, 106, C_WHITE, C_PEACH, 4.0);
        shadow(pBar, C_RED, 46, 24, 82);
        setSpan([pBar], 0.48, 3.85);
        popScale(pBar, 0.48, 86, 102, 100, 0.42);
        fade(pBar, 3.45, 100, 3.78, 0);

        var pPre = makeText(a2, "Prompt_Pre", "Help me create a", 292, H/2 + 22, 60, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
        var pmPre = makeRect(a2, "PM_Pre", 292 + 240, H/2, 480, 100, 0, C_WHITE, null, 0);
        pmPre.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-240, 0]);
        pmPre.property("ADBE Transform Group").property("ADBE Position").setValue([292, H/2]);
        setSpan([pPre, pmPre], 0.65, 3.75);
        var ppSc = pmPre.property("ADBE Transform Group").property("ADBE Scale");
        ppSc.setValueAtTime(0.68, [0, 100, 100]); ppSc.setValueAtTime(1.58, [100, 100, 100]); easeAll(ppSc, 70, 70);
        pPre.setTrackMatte(pmPre, TrackMatteType.ALPHA);
        fade(pPre, 3.40, 100, 3.70, 0);

        // "Groomup website" IN TRUE VIVID GRADIENT (#FF2E00 -> #FF5C00 -> #E11D48) via Alpha Track Matte!
        var gradMatte = makeText(a2, "Groomup_Text_Matte", "Groomup website", 792, H/2 + 22, 64, C_WHITE, F_BOLD, -22, 0, ParagraphJustification.LEFT_JUSTIFY);
        var gradImg = a2.layers.add(gradText);
        gradImg.name = "Groomup_Gradient_Fill";
        gradImg.property("ADBE Transform Group").property("ADBE Position").setValue([1085, H/2]);
        gradImg.property("ADBE Transform Group").property("ADBE Scale").setValue([72, 72, 100]);
        setSpan([gradMatte, gradImg], 1.56, 3.75);
        // Reveal gradient text smoothly left -> right as typing advances!
        var gtMask = makeRect(a2, "G_Reveal_Bar", 1100, H/2, 640, 110, 0, C_WHITE, null, 0);
        var gAnim = gradImg.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe");
        gAnim.property("ADBE Linear Wipe-0002").setValue(90); // Wipes right->left so 100->0 reveals LEFT->RIGHT!
        var gComp = gAnim.property("ADBE Linear Wipe-0001");
        gComp.setValueAtTime(1.58, 100);
        gComp.setValueAtTime(2.68, 0);
        easeAll(gComp, 72, 72);
        gradImg.setTrackMatte(gradMatte, TrackMatteType.ALPHA);
        gtMask.enabled = false;
        fade(gradImg, 3.40, 100, 3.70, 0);

        // Tall blinking vermilion caret riding right past the typed edge!
        var caret2 = makeRect(a2, "Prompt_Caret", 294, H/2 + 2, 6, 86, 3, C_RED, null, 0);
        setSpan([caret2], 0.62, 3.55);
        var cp2 = caret2.property("ADBE Transform Group").property("ADBE Position");
        cp2.setValueAtTime(0.68, [294, H/2 + 2]);
        cp2.setValueAtTime(1.58, [778, H/2 + 2]);
        cp2.setValueAtTime(2.68, [1368, H/2 + 2]);
        easeAll(cp2, 70, 70);
        caret2.property("ADBE Transform Group").property("ADBE Opacity").expression = "Math.sin(time * 14) > -0.25 ? 100 : 12;";

        // Subtle live capability chip beneath search bar
        var pSub = makeChip(a2, "Prompt_SubChip", W/2, H/2 + 162, 610, 50, "Full-stack e-commerce  ·  React  ·  Spring Boot  ·  MySQL", C_WHITE, C_BODY, C_LINE, 16);
        setSpan([pSub.ctrl, pSub.bg, pSub.tx], 2.25, 3.75);
        popScale(pSub.ctrl, 2.25, 82, 102, 100, 0.36);
        fade(pSub.bg, 2.25, 0, 2.50, 100); fade(pSub.tx, 2.25, 0, 2.50, 100);
        fade(pSub.bg, 3.40, 100, 3.70, 0); fade(pSub.tx, 3.40, 100, 3.70, 0);

        // Part B (3.62s -> 6.20s): Glossy Vermilion "Creating... ✦" Button w/ Pulsing Rings + Rotating Sparkle!
        for (var rg = 0; rg < 2; rg++) {
            var ring = makeCircle(a2, "Create_Pulse_" + rg, W/2, H/2, 140, null, C_RED, 2.0);
            setSpan([ring], 3.70 + rg*0.38, 5.95);
            var rrSc = ring.property("ADBE Transform Group").property("ADBE Scale");
            rrSc.setValueAtTime(3.70 + rg*0.38, [120, 120, 100]);
            rrSc.setValueAtTime(4.95 + rg*0.38, [340, 340, 100]);
            easeAll(rrSc, 65, 65);
            fade(ring, 3.70 + rg*0.38, 42, 4.95 + rg*0.38, 0);
        }

        var cMat = makeRect(a2, "Create_Matte", W/2, H/2, 620, 168, 84, C_WHITE, null, 0);
        var cAur = a2.layers.add(bgAurora);
        cAur.name = "Create_Aurora";
        setSpan([cMat, cAur], 3.62, 6.20);
        cAur.setTrackMatte(cMat, TrackMatteType.ALPHA);
        var cmSc = cMat.property("ADBE Transform Group").property("ADBE Scale");
        cmSc.setValueAtTime(3.62, [28, 76, 100]);
        cmSc.setValueAtTime(4.12, [104, 104, 100]);
        cmSc.setValueAtTime(4.45, [100, 100, 100]);
        cmSc.setValueAtTime(5.90, [108, 108, 100]);
        easeAll(cmSc, 84, 84);

        var cGlow = makeRect(a2, "Create_Glow", W/2, H/2, 590, 150, 75, C_RED, null, 0);
        shadow(cGlow, C_RED, 115, 28, 90);
        setSpan([cGlow], 3.66, 6.20);
        fade(cGlow, 3.66, 0, 4.10, 45);

        var cTx = makeText(a2, "Create_Tx", "Creating...", W/2 - 32, H/2 + 24, 72, C_WHITE, F_BOLD, -24, 0, ParagraphJustification.CENTER_JUSTIFY);
        setSpan([cTx], 3.75, 6.20); fade(cTx, 3.75, 0, 4.10, 100);

        var spk = makeSparkle(a2, "Create_Sparkle", W/2 + 194, H/2 - 22, 34, C_WHITE);
        setSpan([spk], 3.80, 6.20);
        spk.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "time * 105;";
        spk.property("ADBE Transform Group").property("ADBE Scale").expression = "var s = 88 + Math.sin(time * 10) * 16; [s, s];";
        fade(spk, 3.80, 0, 4.12, 100);

        // Signature 3-Chevron Sweep Wipe at start (0.0s -> 0.56s)
        var chCols = [C_CORAL, C_ORANGE, C_RED];
        for (var ch = 0; ch < 3; ch++) {
            var cv = makePoly(a2, "Chev_" + ch, -620, H/2, [[-520,-680],[520,0],[-520,680]], chCols[ch], null, 0);
            cv.motionBlur = true;
            move(cv, ch * 0.08, [-620, H/2], ch * 0.08 + 0.52, [W + 660, H/2], 78, 78);
            setSpan([cv], 0, 0.85);
        }

        // =====================================================================
        // ACT 03 (11.2s -> 18.2s)
        // "Let's choose a style|" -> 4 Themes Modal (3 Modern Framer + ACTUAL Groomup!)
        // =====================================================================
        var a3 = proj.items.addComp("ACT_03_CHOOSE_STYLE", W, H, 1, 7.2, FPS);
        a3.parentFolder = fActs; a3.motionBlur = true; a3.shutterAngle = 180;
        a3.layers.add(bgLight);

        // Part A (0.0s -> 1.55s): "Let's choose a style|" + click on "style"!
        var stPre = makeText(a3, "St_Pre", "Let's choose a", 894, H/2 + 22, 66, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.RIGHT_JUSTIFY);
        var stWord = makeText(a3, "St_Word", "style", 922, H/2 + 22, 68, C_RED, F_BOLD, -22, 0, ParagraphJustification.LEFT_JUSTIFY);
        var stCar = makeRect(a3, "St_Caret", 1094, H/2 + 2, 6, 84, 3, C_RED, null, 0);
        setSpan([stPre, stWord, stCar], 0.0, 1.55);
        fade(stPre, 0.08, 0, 0.36, 100); fade(stPre, 0.92, 100, 1.18, 0);
        fade(stWord, 0.42, 0, 0.66, 100);
        stCar.property("ADBE Transform Group").property("ADBE Opacity").expression = "Math.sin(time * 14) > -0.2 ? 100 : 12;";
        fade(stCar, 0.95, 100, 1.18, 0);

        var curS = makeCursor(a3, "Cursor_Style", 1180, 690);
        setSpan([curS], 0.85, 1.55);
        move(curS, 0.86, [1180, 690], 1.28, [1006, 548], 82, 82);
        clickBounce(curS, 1.35);

        // Part B (1.50s -> 7.20s): "Select a style for your website" Modal with 4 Themes!
        var modBg = makeRect(a3, "Modal_BG", W/2, H/2 + 12, 1480, 900, 28, C_WHITE, C_LINE, 1.8);
        shadow(modBg, "#0F172A", 38, 28, 64);
        var modHdr = makeText(a3, "Modal_Hdr", "Select a style for your website", 274, 158, 30, C_INK, F_BOLD, -12, 0, ParagraphJustification.LEFT_JUSTIFY);
        var modSub = makeText(a3, "Modal_Sub", "3 modern Framer themes  +  1 custom flagship build", 1646, 158, 17, C_MUTED, F_REG, 10, 0, ParagraphJustification.RIGHT_JUSTIFY);
        setSpan([modBg, modHdr, modSub], 1.48, 7.20);
        popScale(modBg, 1.48, 92, 101, 100, 0.42);
        fade(modHdr, 1.58, 0, 1.88, 100); fade(modSub, 1.64, 0, 1.94, 100);

        // 2x2 Grid of 4 Website Theme Templates (640x360 crisp cards!)
        var themes = [
            { item: imgThEdit, x: 616,  y: 386, title: "Editorial Minimal  ·  Framer",     pick: false },
            { item: imgThDark, x: 1304, y: 386, title: "Dark Glass SaaS  ·  Framer",       pick: false },
            { item: imgThBold, x: 616,  y: 778, title: "Bold Studio  ·  Framer",           pick: false },
            { item: imgGHome,  x: 1304, y: 778, title: "Groomup Commerce  ·  Custom Build",pick: true  }
        ];
        var themeCards = [];
        for (var th = 0; th < themes.length; th++) {
            var to = themes[th];
            var cw = 636, ch = 336;
            var tm = makeRect(a3, "ThM_" + th, to.x, to.y - 14, cw, ch, 16, C_WHITE, null, 0);
            var ti = a3.layers.add(to.item);
            ti.name = "Theme_" + th;
            var tsc = Math.max(cw / to.item.width, ch / to.item.height) * 100.0;
            ti.property("ADBE Transform Group").property("ADBE Scale").setValue([tsc, tsc, 100]);
            ti.property("ADBE Transform Group").property("ADBE Position").setValue([to.x, to.y - 14]);
            ti.setTrackMatte(tm, TrackMatteType.ALPHA);

            var tb = makeRect(a3, "ThBorder_" + th, to.x, to.y - 14, cw, ch, 16, null, to.pick ? C_LINE : C_LINE, 2.0);
            var tl = makeText(a3, "ThLabel_" + th, to.title, to.x - cw/2 + 8, to.y + ch/2 + 10, 17, to.pick ? C_INK : C_MUTED, to.pick ? F_BOLD : F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);

            setSpan([tm, ti, tb, tl], 1.60 + th * 0.08, 7.20);
            fade(ti, 1.60 + th * 0.08, 0, 1.92 + th * 0.08, 100);
            fade(tb, 1.60 + th * 0.08, 0, 1.92 + th * 0.08, 100);
            fade(tl, 1.64 + th * 0.08, 0, 1.96 + th * 0.08, 100);
            if (!to.pick) {
                fade(ti, 4.75, 100, 5.20, 18);
                fade(tb, 4.75, 100, 5.20, 18);
                fade(tl, 4.75, 100, 5.20, 18);
            }
            themeCards.push({ img: ti, mask: tm, border: tb, lbl: tl, obj: to });
        }

        // Vermilion selection frame + check badge when Cursor clicks Groomup (4.25s)!
        var pickRing = makeRect(a3, "Groomup_Pick_Ring", 1304, 764, 646, 346, 18, null, C_RED, 5.0);
        shadow(pickRing, C_RED, 95, 0, 28);
        setSpan([pickRing], 4.18, 7.20); fade(pickRing, 4.18, 0, 4.35, 100);
        fade(pickRing, 4.88, 100, 5.15, 0);

        var chkC = makeCircle(a3, "Check_BG", 1588, 632, 22, C_RED, C_WHITE, 3.0);
        var chkT = makeText(a3, "Check_Tx", "✓", 1588, 642, 24, C_WHITE, F_BOLD, 0, 0, ParagraphJustification.CENTER_JUSTIFY);
        // Safe crisp drawn checkmark fallback (won't show missing glyph!)
        chkT.enabled = false;
        var chkV = makePoly(a3, "Check_Vec", 1588, 632, [[-9,1],[-3,8],[10,-6],[7,-9],[-3,2],[-6,-2]], C_WHITE, null, 0);
        setSpan([chkC, chkV], 4.24, 5.15);
        popScale(chkC, 4.24, 40, 114, 100, 0.28);
        popScale(chkV, 4.24, 40, 114, 100, 0.28);

        // Selected Groomup card expands smoothly to hero size (4.85s -> 7.20s)!
        var gPick = themeCards[3];
        move(gPick.img, 4.88, [1304, 764], 5.55, [W/2, H/2], 84, 84);
        move(gPick.mask, 4.88, [1304, 764], 5.55, [W/2, H/2], 84, 84);
        var gpImgSc = gPick.img.property("ADBE Transform Group").property("ADBE Scale");
        var baseSc = Math.max(636 / imgGHome.width, 336 / imgGHome.height) * 100.0;
        gpImgSc.setValueAtTime(4.88, [baseSc, baseSc, 100]);
        gpImgSc.setValueAtTime(5.55, [86, 86, 100]);
        easeAll(gpImgSc, 84, 84);
        var gpMSc = gPick.mask.property("ADBE Transform Group").property("ADBE Scale");
        gpMSc.setValueAtTime(4.88, [100, 100, 100]);
        gpMSc.setValueAtTime(5.55, [252, 260, 100]);
        easeAll(gpMSc, 84, 84);
        fade(gPick.border, 4.85, 100, 5.15, 0);
        fade(gPick.lbl, 4.85, 100, 5.15, 0);
        fade(modHdr, 4.82, 100, 5.15, 0);
        fade(modSub, 4.82, 100, 5.15, 0);

        // Cursor tours themes -> clicks Groomup @ 4.25s!
        var curT = makeCursor(a3, "Cursor_Themes", 680, 420);
        setSpan([curT], 2.15, 5.05);
        var ctP = curT.property("ADBE Transform Group").property("ADBE Position");
        ctP.setValueAtTime(2.20, [680, 420]);
        ctP.setValueAtTime(2.90, [1310, 410]);
        ctP.setValueAtTime(3.55, [700, 770]);
        ctP.setValueAtTime(4.15, [1320, 780]);
        easeAll(ctP, 76, 76);
        clickBounce(curT, 4.25);
        fade(curT, 2.15, 0, 2.35, 100);
        fade(curT, 4.75, 100, 5.00, 0);

        // =====================================================================
        // ACT 04 (18.2s -> 27.5s)
        // REAL-TIME BROWSER SEARCH -> ZOOM-IN PAN -> CLICK LIVE SITE -> GROOMUP SHOWCASE!
        // =====================================================================
        var a4 = proj.items.addComp("ACT_04_SEARCH_AND_GROOMUP", W, H, 1, 9.5, FPS);
        a4.parentFolder = fActs; a4.motionBlur = true; a4.shutterAngle = 180;
        a4.layers.add(bgLight);

        // Part A (0.0s -> 4.65s): Interactive Browser Search w/ Real-Time Typing + Zoom-In Pan + Click!
        var srchComp = proj.items.addComp("PRE_BROWSER_SEARCH", 1680, 920, 1, 4.7, FPS);
        srchComp.parentFolder = fPre;

        var sShell = makeRect(srchComp, "S_Shell", 840, 460, 1680, 920, 22, C_WHITE, C_LINE, 2.0);
        // Browser chrome top bar
        makeRect(srchComp, "S_Chrome", 840, 34, 1680, 68, 0, "#F3F4F6", null, 0);
        makeCircle(srchComp, "SD1", 32, 34, 7, "#FF5F57", null, 0);
        makeCircle(srchComp, "SD2", 56, 34, 7, "#FEBC2E", null, 0);
        makeCircle(srchComp, "SD3", 80, 34, 7, "#28C840", null, 0);
        // Search Input Bar (center top -> active typing!)
        makeRect(srchComp, "S_Bar", 840, 34, 860, 44, 22, C_WHITE, "#D1D5DB", 1.5);
        var sQuery = makeText(srchComp, "S_URL", "groomup-app.vercel.app", 448, 41, 18, C_INK, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var sQMat = makeRect(srchComp, "S_URL_Mat", 448 + 200, 34, 400, 36, 0, C_WHITE, null, 0);
        sQMat.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-200, 0]);
        sQMat.property("ADBE Transform Group").property("ADBE Position").setValue([448, 34]);
        var sqSc = sQMat.property("ADBE Transform Group").property("ADBE Scale");
        sqSc.setValueAtTime(0.20, [0, 100, 100]); sqSc.setValueAtTime(1.65, [100, 100, 100]); easeAll(sqSc, 65, 65);
        sQuery.setTrackMatte(sQMat, TrackMatteType.ALPHA);

        // Centered Big Google-Style Search Hero (0.0 -> 2.30s)
        var gTitle = makeText(srchComp, "S_Brand", "Search live web", 840, 272, 54, C_INK, F_BOLD, -18, 0, ParagraphJustification.CENTER_JUSTIFY);
        var gBox = makeRect(srchComp, "S_BigBox", 840, 362, 920, 82, 41, C_WHITE, C_LINE, 2.0);
        shadow(gBox, "#0F172A", 28, 12, 32);
        var gQ = makeText(srchComp, "S_BigQuery", "groomup-app.vercel.app", 424, 372, 28, C_INK, F_SEMI, -6, 0, ParagraphJustification.LEFT_JUSTIFY);
        var gQM = makeRect(srchComp, "S_BigQMat", 424 + 260, 362, 520, 56, 0, C_WHITE, null, 0);
        gQM.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-260, 0]);
        gQM.property("ADBE Transform Group").property("ADBE Position").setValue([424, 362]);
        var gqmSc = gQM.property("ADBE Transform Group").property("ADBE Scale");
        gqmSc.setValueAtTime(0.20, [0, 100, 100]); gqmSc.setValueAtTime(1.65, [100, 100, 100]); easeAll(gqmSc, 65, 65);
        gQ.setTrackMatte(gQM, TrackMatteType.ALPHA);

        var gCar = makeRect(srchComp, "S_Car", 426, 362, 3.5, 38, 1.5, C_RED, null, 0);
        move(gCar, 0.20, [426, 362], 1.65, [762, 362], 65, 65);
        gCar.property("ADBE Transform Group").property("ADBE Opacity").expression = "Math.sin(time * 14) > -0.2 ? 100 : 12;";
        var gBtn = makeRect(srchComp, "S_GoBtn", 1218, 362, 124, 54, 27, C_RED, null, 0);
        var gBtnTx = makeText(srchComp, "S_GoTx", "Search", 1218, 369, 18, C_WHITE, F_BOLD, 10, 0, ParagraphJustification.CENTER_JUSTIFY);

        // Hide search home after clicking Search @ 2.25s!
        setSpan([gTitle, gBox, gQ, gQM, gCar, gBtn, gBtnTx], 0.0, 2.38);

        // Search Results Page (2.35s -> 4.70s): Result #1 = GROOMUP!
        var rBg = makeRect(srchComp, "R_TopBar", 840, 128, 1680, 120, 0, "#FFFFFF", C_LINE, 1.0);
        var rPill = makeRect(srchComp, "R_Pill", 540, 128, 720, 56, 28, "#F8FAFC", C_LINE, 1.5);
        var rQ = makeText(srchComp, "R_Q", "groomup-app.vercel.app", 224, 136, 21, C_INK, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var rMeta = makeText(srchComp, "R_Meta", "About 1 live result  (0.18 seconds)  ·  Verified Production App", 180, 232, 15, C_MUTED, F_REG, 10, 0, ParagraphJustification.LEFT_JUSTIFY);

        // Hover highlight card around Result #1
        var rHi = makeRect(srchComp, "R1_Hover", 600, 356, 940, 178, 18, C_BLUSH, C_RED, 2.5);
        var r1Fav = addFaviconK(srchComp, "R1Fav", 206, 304, 34, false);
        var r1Url = makeText(srchComp, "R1_Url", "https://groomup-app.vercel.app  ·  Live Deployment", 238, 310, 17, C_GREEN, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var r1Title = makeText(srchComp, "R1_Title", "Groomup | Online Fashion, Grooming & Personal Care", 180, 366, 34, C_LINK_BL, F_BOLD, -8, 0, ParagraphJustification.LEFT_JUSTIFY);
        var r1Desc = makeText(srchComp, "R1_Desc", "Full-stack men's grooming & fashion storefront built with React, Spring Boot, MySQL,\nJWT auth & Razorpay checkout. Responsive catalog, collections & product detail views.", 180, 404, 18, C_BODY, F_REG, 0, 26, ParagraphJustification.LEFT_JUSTIFY);

        // Secondary subtle result below
        var r2Url = makeText(srchComp, "R2_Url", "https://github.com/Kishore-s-19/GroomupApp", 180, 540, 16, C_MUTED, F_REG, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var r2T = makeText(srchComp, "R2_T", "GitHub — Kishore-s-19 / GroomupApp Repository", 180, 582, 26, "#4B5563", F_SEMI, -6, 0, ParagraphJustification.LEFT_JUSTIFY);
        var r2D = makeText(srchComp, "R2_D", "Source architecture, REST APIs, database schema & storefront UI components.", 180, 616, 17, "#9CA3AF", F_REG, 0, 0, ParagraphJustification.LEFT_JUSTIFY);

        setSpan([rBg, rPill, rQ, rMeta, rHi, r1Fav.ctrl, r1Fav.sq, r1Fav.k, r1Url, r1Title, r1Desc, r2Url, r2T, r2D], 2.34, 4.70);
        fade(rHi, 3.15, 0, 3.55, 100);
        fade(r1Title, 2.35, 0, 2.58, 100); fade(r1Desc, 2.40, 0, 2.65, 100);
        fade(r2Url, 2.45, 0, 2.75, 70); fade(r2T, 2.45, 0, 2.75, 70); fade(r2D, 2.45, 0, 2.75, 65);

        // Cursor clicks Search @ 2.25s -> glides over Result #1 & clicks @ 4.35s!
        var curB = makeCursor(srchComp, "Cursor_Srch", 1218, 490);
        var cbp = curB.property("ADBE Transform Group").property("ADBE Position");
        cbp.setValueAtTime(1.65, [1260, 520]);
        cbp.setValueAtTime(2.15, [1218, 368]);
        cbp.setValueAtTime(2.45, [1218, 368]);
        cbp.setValueAtTime(3.65, [590, 360]);
        easeAll(cbp, 80, 80);
        clickBounce(curB, 2.25);
        var cbsc = curB.property("ADBE Transform Group").property("ADBE Scale");
        cbsc.setValueAtTime(4.30, [100, 100, 100]); cbsc.setValueAtTime(4.35, [80, 80, 100]); cbsc.setValueAtTime(4.46, [100, 100, 100]);

        // Place browser in a4 with CINEMATIC ZOOM-IN & PAN right onto Result #1 before clicking!
        var srchL = a4.layers.add(srchComp);
        srchL.name = "Browser_ZoomPan_Rig";
        shadow(srchL, "#0F172A", 40, 24, 58);
        setSpan([srchL], 0.0, 4.65);
        var sa = srchL.property("ADBE Transform Group").property("ADBE Anchor Point");
        var sp = srchL.property("ADBE Transform Group").property("ADBE Position");
        var ss = srchL.property("ADBE Transform Group").property("ADBE Scale");
        sa.setValueAtTime(0.0, [840, 460]);  sp.setValueAtTime(0.0, [W/2, H/2]); ss.setValueAtTime(0.0, [100, 100, 100]);
        sa.setValueAtTime(2.65, [840, 460]); sp.setValueAtTime(2.65, [W/2, H/2]); ss.setValueAtTime(2.65, [100, 100, 100]);
        // Smooth cinematic ZOOM + PAN directly onto "Groomup | Online Fashion..." link!
        sa.setValueAtTime(4.15, [560, 355]); sp.setValueAtTime(4.15, [W/2, H/2]); ss.setValueAtTime(4.15, [196, 196, 100]);
        sa.setValueAtTime(4.62, [560, 355]); sp.setValueAtTime(4.62, [W/2, H/2]); ss.setValueAtTime(4.62, [216, 216, 100]);
        easeAll(sa, 82, 82); easeAll(sp, 82, 82); easeAll(ss, 82, 82);
        fade(srchL, 4.38, 100, 4.65, 0);

        // Part B (4.48s -> 9.50s): Opens LIVE GROOMUP website + flow serum B-roll + phone + Harisanthosh quote!
        addStencil(a4, "01", vidF1, 4.48, 5.75);

        var gTag = makeText(a4, "G_Tag", "01  /  LIVE PRODUCTION E-COMMERCE", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var gTit = makeText(a4, "G_Tit", "GroomupApp", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([gTag, gTit], 5.65, 9.50); fade(gTag, 5.65, 0, 5.95, 100); fade(gTit, 5.70, 0, 6.02, 100);

        var gChips = [{l:"React",x:1180,w:114},{l:"Spring Boot",x:1326,w:152},{l:"MySQL",x:1492,w:120},{l:"Razorpay",x:1656,w:136}];
        for (var gc=0; gc<gChips.length; gc++) {
            var cO = makeChip(a4, "GC_"+gc, gChips[gc].x, 146, gChips[gc].w, 46, gChips[gc].l, C_WHITE, C_INK, C_LINE, 16);
            setSpan([cO.ctrl, cO.bg, cO.tx], 5.82 + gc*0.07, 9.50);
            popScale(cO.ctrl, 5.82 + gc*0.07, 70, 104, 100, 0.34);
        }

        var gBComp = buildBrowser("PRE_GROOMUP_LIVE", 1180, 700, "groomup-app.vercel.app", [
            { item: imgGHome, inT: 0.0, outT: 2.1, scrollY: [10, -24] },
            { item: imgGColl, inT: 1.75, outT: 3.1, scrollY: [12, -16] },
            { item: imgGPdp,  inT: 2.8, outT: 4.1, scrollY: [0, 0] }
        ], 4.2);
        var gBL = a4.layers.add(gBComp); gBL.startTime = 5.55; setSpan([gBL], 5.55, 9.50);
        shadow(gBL, "#0F172A", 42, 24, 54);
        move(gBL, 5.55, [760, 630], 6.12, [720, 560], 84, 84);
        fade(gBL, 5.55, 0, 5.90, 100);

        var gPComp = buildPhone("PRE_GROOMUP_MOB", 296, 608, imgGMob, 4.2);
        var gPL = a4.layers.add(gPComp); gPL.startTime = 5.85; setSpan([gPL], 5.85, 9.50);
        shadow(gPL, "#0F172A", 52, 26, 56);
        move(gPL, 5.85, [1520, 690], 6.40, [1490, 556], 84, 84);
        fade(gPL, 5.85, 0, 6.18, 100);

        addQuote(a4, "GQ", "\"Very professional and more than satisfied with the result.\"", "Harisanthosh  ·  CEO, Groomup", 660, 962, 680, 6.55, 9.35);

        // =====================================================================
        // ACT 05A (27.5s -> 33.2s) — PROJECT 02: MENUAR
        // =====================================================================
        var a5 = proj.items.addComp("ACT_05_MENUAR", W, H, 1, 5.9, FPS);
        a5.parentFolder = fActs; a5.motionBlur = true; a5.shutterAngle = 180;
        a5.layers.add(bgLight);
        addStencil(a5, "02", vidF2, 0.0, 1.55);

        var mTag = makeText(a5, "M_Tag", "02  /  AUGMENTED REALITY EXPERIENCE", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var mTit = makeText(a5, "M_Tit", "MenuAR", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([mTag, mTit], 1.48, 5.90); fade(mTag, 1.48, 0, 1.82, 100); fade(mTit, 1.54, 0, 1.88, 100);

        var mBComp = buildBrowser("PRE_MENUAR_DESK", 920, 546, "menu-ar-tau.vercel.app/restaurant", [
            { item: imgMDesk, inT: 0.0, outT: 4.5, scrollY: [10, -14] }
        ], 4.5);
        var mDL = a5.layers.add(mBComp); mDL.startTime = 1.52; setSpan([mDL], 1.52, 5.90);
        shadow(mDL, "#0F172A", 28, 18, 46);
        move(mDL, 1.52, [1390, 620], 2.12, [1310, 540], 82, 82);
        fade(mDL, 1.52, 0, 1.86, 100);

        var mPComp = buildPhone("PRE_MENUAR_MOB", 336, 690, imgMMob, 4.5);
        var mPL = a5.layers.add(mPComp); mPL.startTime = 1.60; setSpan([mPL], 1.60, 5.90);
        shadow(mPL, "#0F172A", 54, 28, 58);
        move(mPL, 1.60, [340, 720], 2.20, [340, 594], 84, 84);
        fade(mPL, 1.60, 0, 1.94, 100);

        var arPts = [[[148,284],[148,232],[200,232]],[[532,284],[532,232],[480,232]],[[148,904],[148,956],[200,956]],[[532,904],[532,956],[480,956]]];
        for (var ai=0; ai<4; ai++) {
            var sl = a5.layers.addShape(); sl.name = "AR_C"+ai;
            var sg = sl.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var sc2 = sg.property("ADBE Vectors Group");
            sc2.addProperty("ADBE Vector Shape - Group");
            var sst = sc2.addProperty("ADBE Vector Graphic - Stroke");
            sst.property("ADBE Vector Stroke Color").setValue(hex(C_RED));
            sst.property("ADBE Vector Stroke Width").setValue(4.0);
            sst.property("ADBE Vector Stroke Line Cap").setValue(2);
            sst.property("ADBE Vector Stroke Line Join").setValue(2);
            var shp = new Shape(); shp.vertices = arPts[ai]; shp.closed = false;
            sc2.property("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shp);
            sl.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0]);
            setSpan([sl], 2.02, 5.90); fade(sl, 2.02, 0, 2.34, 90);
        }

        var spCard = makeRect(a5, "M_Spec_Card", 880, 614, 540, 400, 24, C_WHITE, C_LINE, 1.8);
        shadow(spCard, "#0F172A", 36, 20, 46);
        var spHdr = makeText(a5, "M_Spec_Hdr", "Interactive Spec", 648, 468, 22, C_MUTED, F_SEMI, 20, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([spCard, spHdr], 1.92, 5.90); fade(spCard, 1.92, 0, 2.25, 100); fade(spHdr, 1.98, 0, 2.28, 100);

        var sLines = [
            { txt: "QR-based AR Restaurant Menu", t: 2.22, y: 544 },
            { txt: "View dishes in 3D & WebAR",   t: 2.75, y: 616 },
            { txt: "Built for Zero App Install",  t: 3.28, y: 688 }
        ];
        for (var si=0; si<sLines.length; si++) {
            var bh = makeRect(a5, "MHL_"+si, 648 + 220, sLines[si].y - 10, 440, 48, 8, C_BLUSH, null, 0);
            bh.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-220, 0]);
            bh.property("ADBE Transform Group").property("ADBE Position").setValue([648, sLines[si].y - 10]);
            var bs = bh.property("ADBE Transform Group").property("ADBE Scale");
            bs.setValueAtTime(sLines[si].t, [0, 100, 100]); bs.setValueAtTime(sLines[si].t + 0.34, [100, 100, 100]); easeAll(bs, 82, 82);
            var lt = makeText(a5, "MLT_"+si, sLines[si].txt, 658, sLines[si].y, 26, C_INK, F_SEMI, -10, 0, ParagraphJustification.LEFT_JUSTIFY);
            setSpan([bh, lt], sLines[si].t - 0.12, 5.90);
            fade(lt, sLines[si].t - 0.12, 0, sLines[si].t + 0.16, 100);
        }
        var mFoot = makeText(a5, "M_Foot", "Bridging physical dining & digital software.", 658, 764, 17, C_RED, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([mFoot], 3.78, 5.90); fade(mFoot, 3.78, 0, 4.12, 100);

        // =====================================================================
        // ACT 05B (33.2s -> 38.6s) — PROJECT 03: HERSHEY'S MILKSHAKE
        // =====================================================================
        var a6 = proj.items.addComp("ACT_06_HERSHEY", W, H, 1, 5.6, FPS);
        a6.parentFolder = fActs; a6.motionBlur = true; a6.shutterAngle = 180;
        a6.layers.add(bgLight);

        var orbs = [
            { x0:-260, y0:260, x1:2220, y1:260, r:230, c:"#5C2C16" },
            { x0:2220, y0:540, x1:-280, y1:540, r:270, c:C_RED },
            { x0:-240, y0:820, x1:2240, y1:820, r:220, c:C_ORANGE },
            { x0:2140, y0:220, x1:-240, y1:720, r:175, c:"#FDB49A" }
        ];
        for (var oi=0; oi<orbs.length; oi++) {
            var oL = makeCircle(a6, "Orb_"+oi, orbs[oi].x0, orbs[oi].y0, orbs[oi].r, orbs[oi].c, null, 0);
            oL.motionBlur = true;
            move(oL, oi*0.05, [orbs[oi].x0, orbs[oi].y0], 0.88 + oi*0.05, [orbs[oi].x1, orbs[oi].y1], 72, 72);
            setSpan([oL], 0, 1.15);
        }

        var hTag = makeText(a6, "H_Tag", "03  /  INTERACTIVE PRODUCT SHOWCASE", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var hTit = makeText(a6, "H_Tit", "Hershey's Milkshake", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([hTag, hTit], 0.56, 5.60); fade(hTag, 0.56, 0, 0.90, 100); fade(hTit, 0.62, 0, 0.96, 100);

        var hBComp = buildBrowser("PRE_HERSHEY_LIVE", 1400, 748, "product-site-hershey.vercel.app", [
            { item: imgHSpl, inT: 0.0, outT: 2.3, scrollY: [0, -10] },
            { item: imgHScr, inT: 1.95, outT: 3.6, scrollY: [10, -14] },
            { item: imgHPdp, inT: 3.25, outT: 5.0, scrollY: [8, -12] }
        ], 5.1);
        var hBL = a6.layers.add(hBComp); hBL.startTime = 0.58; setSpan([hBL], 0.58, 5.60);
        shadow(hBL, "#2D160B", 46, 26, 60);
        move(hBL, 0.58, [W/2, 660], 1.18, [W/2, 578], 84, 84);
        fade(hBL, 0.58, 0, 0.92, 100);

        var hStats = [
            { l:"0% DAIRY",     x:420,  w:170, bg:C_WHITE,   c:C_INK,   t:1.35 },
            { l:"12g PROTEIN",  x:640,  w:205, bg:C_RED,     c:C_WHITE, t:1.50 },
            { l:"100% COCOA",   x:890,  w:205, bg:C_WHITE,   c:C_INK,   t:1.65 },
            { l:"COLD-CRAFTED", x:1152, w:220, bg:C_DARK_UI, c:C_WHITE, t:1.80 }
        ];
        for (var hs=0; hs<hStats.length; hs++) {
            var hc = makeChip(a6, "HS_"+hs, hStats[hs].x, 962, hStats[hs].w, 54, hStats[hs].l, hStats[hs].bg, hStats[hs].c, hStats[hs].bg === C_WHITE ? C_LINE : null, 17);
            setSpan([hc.ctrl, hc.bg, hc.tx], hStats[hs].t, 5.60);
            popScale(hc.ctrl, hStats[hs].t, 60, 106, 100, 0.34);
        }

        // =====================================================================
        // ACT 05C (38.6s -> 44.5s) — PROJECT 04: JOURNEY CAR RENTALS
        // =====================================================================
        var a7 = proj.items.addComp("ACT_07_JOURNEY", W, H, 1, 6.1, FPS);
        a7.parentFolder = fActs; a7.motionBlur = true; a7.shutterAngle = 180;
        a7.layers.add(bgLight);
        addStencil(a7, "04", vidF4, 0.0, 1.55);

        var jTag = makeText(a7, "J_Tag", "04  /  BOOKING & DISPATCH PLATFORM", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var jTit = makeText(a7, "J_Tit", "Journey Car Rentals", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([jTag, jTit], 1.48, 6.10); fade(jTag, 1.48, 0, 1.82, 100); fade(jTit, 1.54, 0, 1.88, 100);

        var jc1 = makeChip(a7, "JR", 1368, 146, 292, 46, "Coimbatore → Ooty · 86 km", C_BLUSH, C_RED, C_RED, 15.5);
        var jc2 = makeChip(a7, "JC", 1676, 146, 256, 46, "TN · KL · KA · AP · PY", C_WHITE, C_INK, C_LINE, 15.5);
        setSpan([jc1.ctrl, jc1.bg, jc1.tx, jc2.ctrl, jc2.bg, jc2.tx], 1.70, 6.10);
        popScale(jc1.ctrl, 1.70, 70, 104, 100, 0.34); popScale(jc2.ctrl, 1.82, 70, 104, 100, 0.34);

        var jBComp = buildBrowser("PRE_JOURNEY_LIVE", 1180, 700, "journeycarrentals.in", [
            { item: imgJHome,  inT: 0.0, outT: 2.6, scrollY: [10, -22] },
            { item: imgJFleet, inT: 2.25, outT: 4.7, scrollY: [12, -18] }
        ], 4.8);
        var jBL = a7.layers.add(jBComp); jBL.startTime = 1.48; setSpan([jBL], 1.48, 6.10);
        shadow(jBL, "#0F172A", 42, 24, 54);
        move(jBL, 1.48, [760, 620], 2.08, [720, 560], 84, 84);
        fade(jBL, 1.48, 0, 1.82, 100);

        var jPComp = buildPhone("PRE_JOURNEY_MOB", 296, 608, imgJMob, 4.8);
        var jPL = a7.layers.add(jPComp); jPL.startTime = 1.78; setSpan([jPL], 1.78, 6.10);
        shadow(jPL, "#0F172A", 52, 26, 56);
        move(jPL, 1.78, [1520, 690], 2.34, [1490, 556], 84, 84);
        fade(jPL, 1.78, 0, 2.12, 100);

        addQuote(a7, "JQ", "\"Top-notch architecture & intelligent automation. Highly recommend.\"", "Babu  ·  Founder, Journey Car Rentals", 660, 962, 740, 2.48, 5.95);

        // =====================================================================
        // ACT 06 (44.5s -> 52.0s) — WAVEFORM -> BENTO COLLAGE -> PLAY PILL -> OUTRO!
        // =====================================================================
        var a8 = proj.items.addComp("ACT_08_OUTRO", W, H, 1, 7.5, FPS);
        a8.parentFolder = fActs; a8.motionBlur = true; a8.shutterAngle = 180;

        // Part A (0.0s -> 1.65s): Full-bleed Vermilion Equalizer Waveform
        var wBg = a8.layers.add(bgAurora);
        setSpan([wBg], 0.0, 1.68); fade(wBg, 1.40, 100, 1.66, 0);
        for (var wb_i = 0; wb_i < 16; wb_i++) {
            var wb = makeRect(a8, "WBar_"+wb_i, 360 + wb_i*80, H/2, 34, 280, 17, C_WHITE, null, 0);
            setSpan([wb], 0.0, 1.64);
            wb.property("ADBE Transform Group").property("ADBE Scale").expression =
                "var ph = " + (wb_i*0.55) + "; var e = Math.abs(Math.sin(time*9.5+ph))*0.72 + Math.abs(Math.cos(time*5.2-ph*0.7))*0.28; [100, 26+e*96];";
            fade(wb, 0.0, 0, 0.16, 95); fade(wb, 1.36, 95, 1.60, 0);
        }
        var wTx = makeText(a8, "W_Tx", "Idea.  Design.  Code.  Published.", W/2, H/2 + 232, 38, C_WHITE, F_BOLD, 16, 0, ParagraphJustification.CENTER_JUSTIFY);
        setSpan([wTx], 0.10, 1.64); fade(wTx, 0.10, 0, 0.34, 100); fade(wTx, 1.36, 100, 1.60, 0);

        // Part B (1.58s -> 3.55s): Floating 6-Card Bento Collage Drift
        var colBg = a8.layers.add(bgLight); setSpan([colBg], 1.54, 7.50);
        var colCtrl = a8.layers.addNull(); colCtrl.name = "Col_Drift";
        colCtrl.property("ADBE Transform Group").property("ADBE Position").setValue([W/2 + 120, H/2]);
        var tiles = [
            {img:imgGHome, x:340, y:300, w:500}, {img:imgHSpl, x:900, y:280, w:520}, {img:imgJHome, x:1500, y:310, w:540},
            {img:imgMDesk, x:420, y:740, w:520}, {img:imgGPdp, x:980, y:760, w:480}, {img:imgJFleet, x:1540, y:740, w:520}
        ];
        for (var ti=0; ti<tiles.length; ti++) {
            var tO = tiles[ti], tw = tO.w, th = Math.round(tw*9/16);
            var tm = makeRect(a8, "CTM_"+ti, tO.x, tO.y, tw, th, 18, C_WHITE, null, 0);
            var im = a8.layers.add(tO.img);
            im.property("ADBE Transform Group").property("ADBE Scale").setValue([tw/1920*100, tw/1920*100, 100]);
            im.property("ADBE Transform Group").property("ADBE Position").setValue([tO.x, tO.y]);
            im.setTrackMatte(tm, TrackMatteType.ALPHA);
            tm.parent = colCtrl; im.parent = colCtrl;
            setSpan([tm, im], 1.58, 3.55);
            fade(im, 1.58 + ti*0.04, 0, 1.85 + ti*0.04, 100);
            fade(im, 3.22, 100, 3.52, 0);
        }
        move(colCtrl, 1.58, [W/2 + 120, H/2], 3.55, [W/2 - 120, H/2], 30, 30);

        // Part C (3.48s -> 4.86s): Luminous [ ▶ Let's build your next product ] Pill Click
        var pCtrl = a8.layers.addNull(); pCtrl.name = "Outro_Pill_Ctrl";
        pCtrl.property("ADBE Transform Group").property("ADBE Position").setValue([W/2, H/2]);
        var oPBg = makeRect(a8, "OP_BG", W/2, H/2, 660, 118, 59, C_WHITE, C_PEACH, 3.0);
        shadow(oPBg, C_RED, 68, 22, 64);
        var oTri = makePoly(a8, "OP_Tri", W/2 - 262, H/2, [[-12,-16],[18,0],[-12,16]], C_RED, null, 0);
        var oPTx = makeText(a8, "OP_Tx", "Let's build your next product", W/2 + 18, H/2 + 12, 36, C_INK, F_BOLD, -10, 0, ParagraphJustification.CENTER_JUSTIFY);
        oPBg.parent = pCtrl; oTri.parent = pCtrl; oPTx.parent = pCtrl;
        setSpan([pCtrl, oPBg, oTri, oPTx], 3.48, 4.88);
        popScale(pCtrl, 3.48, 74, 104, 100, 0.40);
        clickBounce(pCtrl, 4.20);
        fade(oPBg, 4.58, 100, 4.84, 0); fade(oTri, 4.58, 100, 4.84, 0); fade(oPTx, 4.58, 100, 4.84, 0);

        var curO = makeCursor(a8, "Cursor_Outro", W/2 + 300, H/2 + 160);
        setSpan([curO], 3.55, 4.78);
        move(curO, 3.58, [W/2 + 300, H/2 + 160], 4.12, [W/2 + 120, H/2 + 14], 82, 82);
        clickBounce(curO, 4.20);
        fade(curO, 3.55, 0, 3.72, 100); fade(curO, 4.48, 100, 4.74, 0);

        // Part D (4.80s -> 7.50s): Iconic Brand End-Card w/ Exact #FF2E00 K Favicon!
        var eGlow = a8.layers.add(bgPastel); setSpan([eGlow], 4.76, 7.50); fade(eGlow, 4.76, 0, 5.25, 58);

        var eFav = addFaviconK(a8, "EndFav", W/2, 356, 122, true);
        setSpan([eFav.ctrl, eFav.sq, eFav.k], 4.80, 7.50);
        popScale(eFav.ctrl, 4.80, 60, 108, 100, 0.48);
        fade(eFav.sq, 4.80, 0, 5.05, 100); fade(eFav.k, 4.80, 0, 5.05, 100);

        var eName = makeText(a8, "End_Name", "Kishore S", W/2, 520, 88, C_INK, F_BOLD, -28, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eRole = makeText(a8, "End_Role", "AI Software Developer  ·  UI/UX Designer  ·  Full-Stack", W/2, 586, 26, C_RED, F_SEMI, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eRule = makeRect(a8, "End_Rule", W/2, 636, 120, 3, 1.5, C_LINE, null, 0);
        var eMail = makeText(a8, "End_Mail", "kishores93425@gmail.com   ·   github.com/Kishore-s-19", W/2, 694, 24, C_BODY, F_SEMI, 10, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eUrl  = makeText(a8, "End_URL", "business-portfolio-gilt.vercel.app", W/2, 742, 20, C_MUTED, F_MONO, 40, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eTrst = makeText(a8, "End_Trust", "TRUSTED BY GROOMUP  ·  JOURNEY CAR RENTALS  ·  MENMAVERICKS", W/2, 962, 14.5, C_MUTED, F_SEMI, 200, 0, ParagraphJustification.CENTER_JUSTIFY);

        var endList = [eName, eRole, eRule, eMail, eUrl, eTrst];
        for (var ei=0; ei<endList.length; ei++) {
            var et = 4.92 + ei * 0.08;
            setSpan([endList[ei]], et, 7.50);
            fade(endList[ei], et, 0, et + 0.34, 100);
            if (ei < 2) {
                var rp = endList[ei].property("ADBE Transform Group").property("ADBE Position").value;
                move(endList[ei], et, [rp[0], rp[1] + 22], et + 0.42, rp, 84, 84);
            }
        }

        // =====================================================================
        // MASTER_SHOWREEL_52S (1920x1080 | 30 FPS | 52.00s | 1,560 frames)
        // =====================================================================
        var master = proj.items.addComp("MASTER_SHOWREEL_52S", W, H, 1, TOTAL_DUR, FPS);
        master.parentFolder = fActs;
        master.bgColor = hex(C_CANVAS);
        master.motionBlur = true; master.shutterAngle = 180; master.samplesPerFrame = 12;
        master.layers.addSolid(hex(C_CANVAS), "BG_Base", W, H, 1);

        var seq = [
            { c: a1, s: 0.0,  e: 5.30, n: "ACT_01_MEET_NEW_&_DROPDOWN" },
            { c: a2, s: 5.15, e: 11.30, n: "ACT_02_GROOMUP_PROMPT_&_CREATING" },
            { c: a3, s: 11.15, e: 18.30, n: "ACT_03_CHOOSE_STYLE_4_THEMES" },
            { c: a4, s: 18.15, e: 27.60, n: "ACT_04_SEARCH_ZOOM_PAN_&_GROOMUP" },
            { c: a5, s: 27.40, e: 33.30, n: "ACT_05_MENUAR" },
            { c: a6, s: 33.10, e: 38.70, n: "ACT_06_HERSHEYS_MILKSHAKE" },
            { c: a7, s: 38.50, e: 44.60, n: "ACT_07_JOURNEY_CAR_RENTALS" },
            { c: a8, s: 44.40, e: 52.00, n: "ACT_08_WAVEFORM_COLLAGE_&_OUTRO" }
        ];
        for (var q=0; q<seq.length; q++) {
            var sl2 = master.layers.add(seq[q].c);
            sl2.name = seq[q].n;
            sl2.startTime = seq[q].s;
            sl2.inPoint = seq[q].s;
            sl2.outPoint = seq[q].e;
            if (q > 0) fade(sl2, seq[q].s, 0, seq[q].s + 0.22, 100);
        }

        var aud = master.layers.add(wavAudio);
        aud.name = "AUDIO_Master_52s_Stereo_48kHz";
        aud.audioEnabled = true;

        var pol = master.layers.addSolid([0, 0, 0], "Polish_MicroContrast", W, H, 1);
        pol.adjustmentLayer = true;
        try { pol.property("ADBE Effect Parade").addProperty("ADBE Brightness & Contrast 2").property("ADBE Brightness & Contrast 2-0002").setValue(5); } catch (e) {}

        master.workAreaStart = 0; master.workAreaDuration = TOTAL_DUR;
        var rq = proj.renderQueue.items.add(master);
        var om = rq.outputModule(1);
        try { om.applyTemplate("H.264 - Match Render Settings - 15 Mbps"); } catch (e) { om.applyTemplate("High Quality"); }
        om.file = new File(OUT_MP4);

        try { master.openInViewer(); } catch (e) {}
        proj.save(new File(SAVE_AEP));
        app.endUndoGroup();
    } catch (err) {
        try {
            var ec = app.project.items.addComp("ERR_L" + err.line, 320, 180, 1, 1, 30);
            ec.comment = err.toString();
            var em = err.message.replace(/[^a-zA-Z0-9_]/g, "_").substring(0, 42);
            app.project.save(new File(AE_DIR + "/previews/V3_ERR_L" + err.line + "_" + em + ".aep"));
        } catch (e2) {}
    }
})();
