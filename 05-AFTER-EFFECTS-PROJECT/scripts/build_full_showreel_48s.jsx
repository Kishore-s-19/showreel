/*
 * build_full_showreel_48s.jsx
 * Complete Autonomous Adobe After Effects 2027 Production
 * Project: Kishore S — SaaS Storytelling Developer Showreel (48.0s)
 * Style DNA: Reverse-engineered from Google Vids launch film (YTSave...Introducing-Google-Vids)
 * Brand Identity: Exact favicon logo (#FF2E00 rounded-square + white K) & verbatim storytelling copy
 *                 from https://business-portfolio-gilt.vercel.app/
 * Strict Rules: ZERO previous K monogram/hologram logo. ZERO avatar/portrait photos.
 * Specs: 1920 x 1080 | 16:9 | 30 FPS | 48.00s (1,440 frames) | Rec.709 | H.264 MP4 | Stereo 48kHz
 * ES3-strict ExtendScript.
 */

(function () {
    var ROOT     = "c:/Users/Kishore/Desktop/showreel";
    var AE_DIR   = ROOT + "/05-AFTER-EFFECTS-PROJECT";
    var ASSETS   = AE_DIR + "/assets/v2";
    var SAVE_AEP = AE_DIR + "/Kishore-Developer-Showreel.aep";
    var OUT_MP4  = ROOT + "/07-FINAL-EXPORT/Kishore-Developer-Showreel.mp4";

    try {
        app.beginUndoGroup("Build Kishore 48s Google Vids Style Showreel");
        try { if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (ce) {}
        app.newProject();
        var proj = app.project;
        proj.bitsPerChannel = 8;
        try { proj.expressionEngine = "javascript-1.0"; } catch (e) {}

        var W = 1920, H = 1080, FPS = 30, TOTAL_DUR = 48.0;

        // Kishore Brand Palette (extracted verbatim from business-portfolio-gilt.vercel.app CSS)
        var C_RED      = "#FF2E00";  // --lien & favicon fill
        var C_ORANGE   = "#FF5C00";  // --primary
        var C_PEACH    = "#FFE4D9";  // soft glow tint
        var C_CORAL    = "#FF8C66";  // mid chevron
        var C_WHITE    = "#FFFFFF";
        var C_CANVAS   = "#FAF9F8";
        var C_INK      = "#111318";
        var C_BODY     = "#3F4652";
        var C_MUTED    = "#6B7280";
        var C_LINE     = "#E5E7EB";
        var C_DARK_UI  = "#0F1116";
        var C_DARK_BAR = "#1A1D24";
        var C_CHIP_BG  = "#FFF1EC";

        // Font preference lists — verified 100% installed on Windows 11 / AE 2027 (zero serif fallback!)
        var F_BLACK = ["SegoeUI-Bold", "Arial-BoldMT"];
        var F_BOLD  = ["SegoeUI-Bold", "Arial-BoldMT"];
        var F_SEMI  = ["SegoeUI-Semibold", "SegoeUI-Bold", "Arial-BoldMT"];
        var F_REG   = ["SegoeUI", "ArialMT"];
        var F_LIGHT = ["SegoeUI-Light", "SegoeUI", "ArialMT"];
        var F_DISP  = ["Bahnschrift", "SegoeUI-Bold", "Arial-BoldMT"];
        var F_MONO  = ["Consolas", "CourierNewPSMT"];

        // ---------------------------------------------------------------------
        // Core Helpers
        // ---------------------------------------------------------------------
        function hex(h) {
            h = h.replace("#", "");
            return [
                parseInt(h.substring(0, 2), 16) / 255.0,
                parseInt(h.substring(2, 4), 16) / 255.0,
                parseInt(h.substring(4, 6), 16) / 255.0
            ];
        }

        function imp(name, folder) {
            var f = new File(ASSETS + "/" + name);
            if (!f.exists) throw new Error("Missing asset: " + f.fsName);
            var item = proj.importFile(new ImportOptions(f));
            if (folder) item.parentFolder = folder;
            return item;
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
            var dims = 1;
            if (vt === PropertyValueType.TwoD) dims = 2;
            else if (vt === PropertyValueType.ThreeD) dims = 3;
            var aIn = [], aOut = [];
            for (var i = 0; i < dims; i++) { aIn.push(ie); aOut.push(oe); }
            try { prop.setTemporalEaseAtKey(k, aIn, aOut); }
            catch (e) { try { prop.setTemporalEaseAtKey(k, [ie], [oe]); } catch (e2) {} }
        }

        function easeAll(prop, inInf, outInf) {
            for (var k = 1; k <= prop.numKeys; k++) easeK(prop, k, inInf, outInf);
        }

        function fade(layer, t0, v0, t1, v1) {
            var op = layer.property("ADBE Transform Group").property("ADBE Opacity");
            op.setValueAtTime(t0, v0);
            op.setValueAtTime(t1, v1);
            easeAll(op, 60, 60);
            return op;
        }

        function move(layer, t0, p0, t1, p1, inInf, outInf) {
            var p = layer.property("ADBE Transform Group").property("ADBE Position");
            p.setValueAtTime(t0, p0);
            p.setValueAtTime(t1, p1);
            easeK(p, p.numKeys - 1, 20, outInf || 82);
            easeK(p, p.numKeys, inInf || 82, 20);
            return p;
        }

        function popScale(layer, t0, sStart, sPeak, sEnd, dur) {
            var sc = layer.property("ADBE Transform Group").property("ADBE Scale");
            sc.setValueAtTime(t0, [sStart, sStart, 100]);
            if (sPeak !== sEnd) {
                sc.setValueAtTime(t0 + dur * 0.68, [sPeak, sPeak, 100]);
                sc.setValueAtTime(t0 + dur, [sEnd, sEnd, 100]);
            } else {
                sc.setValueAtTime(t0 + dur, [sEnd, sEnd, 100]);
            }
            easeAll(sc, 78, 78);
            return sc;
        }

        function makeRect(comp, name, cx, cy, w, h, r, fillHex, strokeHex, strokeW) {
            var l = comp.layers.addShape();
            l.name = name;
            l.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var grp = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            grp.name = "G";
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
            var sh = new Shape();
            sh.vertices = pts;
            sh.closed = true;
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
            td.applyFill = true;
            td.applyStroke = false;
            setFont(td, fontList);
            if (typeof tracking === "number") td.tracking = tracking;
            if (typeof leading === "number" && leading > 0) { td.autoLeading = false; td.leading = leading; }
            td.justification = just || ParagraphJustification.LEFT_JUSTIFY;
            p.setValue(td);
            l.property("ADBE Transform Group").property("ADBE Position").setValue([x, y]);
            return l;
        }

        function shadow(layer, colorHex, op255, dist, soft) {
            var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
            fx.property("ADBE Drop Shadow-0001").setValue(hex(colorHex));
            fx.property("ADBE Drop Shadow-0002").setValue(op255);
            fx.property("ADBE Drop Shadow-0003").setValue(180);
            fx.property("ADBE Drop Shadow-0004").setValue(dist);
            fx.property("ADBE Drop Shadow-0005").setValue(soft);
            return fx;
        }

        function dirBlur(layer, angle) {
            var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Motion Blur");
            fx.property("ADBE Motion Blur-0001").setValue(angle);
            fx.property("ADBE Motion Blur-0002").setValue(0);
            return fx;
        }

        // Exact Favicon Logo from https://business-portfolio-gilt.vercel.app/
        // <rect width="100" height="100" rx="20" fill="#FF2E00"/> + white bold "K"
        function addFaviconK(comp, prefix, cx, cy, sz, useShadow) {
            var ctrl = comp.layers.addNull();
            ctrl.name = prefix + "_Ctrl";
            ctrl.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);

            var sq = makeRect(comp, prefix + "_Squircle", cx, cy, sz, sz, sz * 0.20, C_RED, null, 0);
            if (useShadow) shadow(sq, C_RED, 70, Math.max(4, sz * 0.14), Math.max(12, sz * 0.36));
            sq.parent = ctrl;

            var kTx = makeText(comp, prefix + "_LetterK", "K", cx, cy + sz * 0.215, sz * 0.58, C_WHITE, F_BLACK, 0, 0, ParagraphJustification.CENTER_JUSTIFY);
            kTx.parent = ctrl;

            return { ctrl: ctrl, sq: sq, k: kTx };
        }

        // Crisp 4-point AI / craft diamond sparkle
        function makeSparkle(comp, name, cx, cy, r, fillHex) {
            var iR = r * 0.24;
            var pts = [
                [0, -r], [iR, -iR], [r, 0], [iR, iR],
                [0, r], [-iR, iR], [-r, 0], [-iR, -iR]
            ];
            return makePoly(comp, name, cx, cy, pts, fillHex, null, 0);
        }

        // Clean SaaS Chip Pill (white or blush fill + optional border)
        function makeChip(comp, name, cx, cy, w, h, label, bgHex, txtHex, borderHex, fontSize) {
            var g = comp.layers.addNull();
            g.name = name + "_Ctrl";
            g.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var bg = makeRect(comp, name + "_BG", cx, cy, w, h, h * 0.5, bgHex, borderHex, borderHex ? 1.5 : 0);
            shadow(bg, "#0F172A", 22, 6, 18);
            var tx = makeText(comp, name + "_Tx", label, cx, cy + (fontSize || 16) * 0.35, fontSize || 16, txtHex, F_SEMI, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
            bg.parent = g; tx.parent = g;
            return { ctrl: g, bg: bg, tx: tx };
        }

        // Vector Arrow Cursor (tip at exact local 0,0)
        function makeCursor(comp, name, x, y) {
            var pts = [[0, 0], [0, 38], [9.5, 29.5], [16.5, 44], [23, 41], [16, 26.5], [28.5, 26]];
            var c = makePoly(comp, name, x, y, pts, "#111318", C_WHITE, 2.4);
            shadow(c, "#000000", 78, 6, 14);
            return c;
        }

        // Reusable Rounded Browser Precomp
        function buildBrowserPrecomp(name, bw, bh, urlStr, shots, dur) {
            var c = proj.items.addComp(name, bw, bh, 1, dur, FPS);
            c.parentFolder = fPre;

            var mShape = makeRect(c, "Mask_Round", bw / 2, bh / 2, bw, bh, 18, C_WHITE, null, 0);
            makeRect(c, "Shell", bw / 2, bh / 2, bw, bh, 18, C_DARK_UI, null, 0);

            var topH = 40;
            for (var si = 0; si < shots.length; si++) {
                var sObj = shots[si];
                var l = c.layers.add(sObj.item);
                l.name = "Shot_" + si;
                var sc = Math.max(bw / 1920.0, (bh - topH) / 1080.0) * 100.0;
                l.property("ADBE Transform Group").property("ADBE Scale").setValue([sc, sc, 100]);
                l.property("ADBE Transform Group").property("ADBE Position").setValue([bw / 2, topH + (bh - topH) / 2]);
                if (sObj.inT !== undefined) l.inPoint = sObj.inT;
                if (sObj.outT !== undefined) l.outPoint = sObj.outT;
                if (sObj.scrollY) {
                    var lp = l.property("ADBE Transform Group").property("ADBE Position");
                    lp.setValueAtTime(sObj.inT || 0, [bw / 2, topH + (bh - topH) / 2 + sObj.scrollY[0]]);
                    lp.setValueAtTime(sObj.outT || dur, [bw / 2, topH + (bh - topH) / 2 + sObj.scrollY[1]]);
                    easeAll(lp, 45, 45);
                }
                if (si > 0) fade(l, sObj.inT, 0, sObj.inT + 0.35, 100);
                l.setTrackMatte(mShape, TrackMatteType.ALPHA);
            }

            // Sleek dark browser chrome bar
            makeRect(c, "Chrome_Bar", bw / 2, topH / 2, bw, topH, 0, C_DARK_BAR, null, 0);
            makeCircle(c, "Dot_R", 22, topH / 2, 5.5, "#FF5F57", null, 0);
            makeCircle(c, "Dot_Y", 40, topH / 2, 5.5, "#FEBC2E", null, 0);
            makeCircle(c, "Dot_G", 58, topH / 2, 5.5, "#28C840", null, 0);
            makeRect(c, "URL_Box", bw / 2, topH / 2, Math.min(340, bw * 0.42), 24, 6, "#262B36", null, 0);
            makeText(c, "URL_Label", urlStr, bw / 2, topH / 2 + 4.5, 12.5, "#C5CCD8", F_REG, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
            makeRect(c, "Rim", bw / 2, bh / 2, bw - 2, bh - 2, 18, null, "#2E3440", 1.5);
            return c;
        }

        // Reusable Clean Phone Mockup Precomp
        function buildPhonePrecomp(name, pw, ph, imgItem, dur) {
            var c = proj.items.addComp(name, pw, ph, 1, dur, FPS);
            c.parentFolder = fPre;

            var pad = 12;
            makeRect(c, "Phone_Body", pw / 2, ph / 2, pw, ph, 42, "#12141A", "#333947", 2.5);
            var sMatte = makeRect(c, "Screen_Matte", pw / 2, ph / 2, pw - pad * 2, ph - pad * 2, 32, C_WHITE, null, 0);

            var imgL = c.layers.add(imgItem);
            imgL.name = "Mobile_UI";
            var sc = Math.max((pw - pad * 2) / imgItem.width, (ph - pad * 2) / imgItem.height) * 100.0;
            imgL.property("ADBE Transform Group").property("ADBE Scale").setValue([sc, sc, 100]);
            var imgP = imgL.property("ADBE Transform Group").property("ADBE Position");
            imgP.setValueAtTime(0, [pw / 2, ph / 2 + 30]);
            imgP.setValueAtTime(dur, [pw / 2, ph / 2 - 22]);
            easeAll(imgP, 45, 45);
            imgL.setTrackMatte(sMatte, TrackMatteType.ALPHA);

            // Minimal Dynamic Island pill
            makeRect(c, "Island", pw / 2, pad + 20, 86, 22, 11, "#0B0C0F", null, 0);
            return c;
        }

        // Reusable Giant Stencil Cutout Reveal over Live 1080p Flow Video
        function addStencilVideoCutout(comp, numStr, flowVid, tStart, tEnd) {
            var stMatte = makeText(comp, "Stencil_" + numStr, numStr, W / 2, H / 2 + 235, 700, C_WHITE, F_BLACK, -20, 0, ParagraphJustification.CENTER_JUSTIFY);
            var stSc = stMatte.property("ADBE Transform Group").property("ADBE Scale");
            stSc.setValueAtTime(tStart, [84, 84, 100]);
            stSc.setValueAtTime(tEnd - 0.35, [104, 104, 100]);
            stSc.setValueAtTime(tEnd + 0.15, [480, 480, 100]);
            easeK(stSc, 1, 20, 75);
            easeK(stSc, 2, 70, 82);
            easeK(stSc, 3, 82, 20);

            var v = comp.layers.add(flowVid);
            v.name = "Flow_Hero_" + numStr;
            v.inPoint = tStart;
            v.outPoint = tEnd + 0.15;
            v.property("ADBE Transform Group").property("ADBE Scale").setValue([104, 104, 100]);
            v.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
            v.setTrackMatte(stMatte, TrackMatteType.ALPHA);
            fade(v, tStart, 0, tStart + 0.22, 100);
            fade(v, tEnd - 0.15, 100, tEnd + 0.12, 0);
            stMatte.inPoint = tStart;
            stMatte.outPoint = tEnd + 0.15;
            return { matte: stMatte, video: v };
        }

        // Subtle Verified Client Quote Toast Pill
        function addQuoteToast(comp, name, quoteStr, authorStr, cx, cy, w, tIn, tOut) {
            var g = comp.layers.addNull();
            g.name = name + "_Ctrl";
            g.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);

            var card = makeRect(comp, name + "_BG", cx, cy, w, 92, 18, C_WHITE, C_LINE, 1.5);
            shadow(card, "#0F172A", 36, 14, 34);
            var bar = makeRect(comp, name + "_Accent", cx - w / 2 + 18, cy, 5, 50, 2.5, C_RED, null, 0);
            var qTx = makeText(comp, name + "_Quote", quoteStr, cx - w / 2 + 38, cy - 6, 19.5, C_INK, F_SEMI, -6, 0, ParagraphJustification.LEFT_JUSTIFY);
            var aTx = makeText(comp, name + "_Author", authorStr, cx - w / 2 + 38, cy + 23, 14.5, C_MUTED, F_REG, 10, 0, ParagraphJustification.LEFT_JUSTIFY);
            card.parent = g; bar.parent = g; qTx.parent = g; aTx.parent = g;

            var gp = g.property("ADBE Transform Group").property("ADBE Position");
            gp.setValueAtTime(tIn, [cx, cy + 32]);
            gp.setValueAtTime(tIn + 0.42, [cx, cy]);
            easeAll(gp, 84, 84);
            var kids = [card, bar, qTx, aTx];
            for (var i = 0; i < kids.length; i++) {
                fade(kids[i], tIn, 0, tIn + 0.30, 100);
                fade(kids[i], tOut - 0.25, 100, tOut, 0);
            }
        }

        // ---------------------------------------------------------------------
        // Project Panel Folders & Imports (NO avatar, NO old K hologram!)
        // ---------------------------------------------------------------------
        var fActs   = proj.items.addFolder("01_ACTS");
        var fPre    = proj.items.addFolder("02_PRECOMPS");
        var fAssets = proj.items.addFolder("03_ASSETS");

        var bgLight     = imp("bg_saas_light.png", fAssets);
        var bgAurora    = imp("bg_vermilion_aurora.png", fAssets);
        var bgPastel    = imp("bg_soft_pastel_aura.png", fAssets);
        var bgDots      = imp("bg_dotgrid_light.png", fAssets);

        var imgGHome    = imp("groomup_home.png", fAssets);
        var imgGColl    = imp("groomup_collection.png", fAssets);
        var imgGPdp     = imp("groomup_pdp.png", fAssets);
        var imgGMobile  = imp("groomup_mobile.png", fAssets);

        var imgMDesk    = imp("menuar_desktop.png", fAssets);
        var imgMMobile  = imp("menuar_mobile.png", fAssets);

        var imgHSplash  = imp("hershey_splash.png", fAssets);
        var imgHPdp     = imp("hershey_pdp.png", fAssets);
        var imgHScroll  = imp("hershey_scroll50.png", fAssets);

        var imgJHome    = imp("journey_home.png", fAssets);
        var imgJFleet   = imp("journey_fleet.png", fAssets);
        var imgJMobile  = imp("journey_mobile.png", fAssets);

        var vidF1Serum  = imp("flow_groomup_serum.mp4", fAssets);
        var vidF2Burger = imp("flow_menuar_burger.mp4", fAssets);
        var vidF4Sedan  = imp("flow_journey_sedan.mp4", fAssets);

        var wavMusic    = imp("showreel-48s-stereo.wav", fAssets);

        // =====================================================================
        // ACT 01 — HOOK (0.0s -> 4.5s)
        // Google Vids Slot-Cycling Hero + Exact #FF2E00 Favicon Pill Click
        // "Meet your  [ K  + Start ]  designer -> developer -> AI builder -> storyteller"
        // =====================================================================
        var a1 = proj.items.addComp("ACT_01_HOOK", W, H, 1, 4.7, FPS);
        a1.parentFolder = fActs;
        a1.motionBlur = true; a1.shutterAngle = 180;

        a1.layers.add(bgLight);
        var a1Dots = a1.layers.add(bgDots);
        a1Dots.property("ADBE Transform Group").property("ADBE Opacity").setValue(40);

        // Master zoom rig for smooth macro dive onto [ K  + Start ] at 3.10s!
        var a1Cam = a1.layers.addNull();
        a1Cam.name = "A1_Camera_Ctrl";
        a1Cam.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
        var a1Pos = a1Cam.property("ADBE Transform Group").property("ADBE Position");
        var a1Sc  = a1Cam.property("ADBE Transform Group").property("ADBE Scale");

        a1Sc.setValueAtTime(3.05, [100, 100, 100]);
        a1Sc.setValueAtTime(3.68, [225, 225, 100]);
        a1Sc.setValueAtTime(4.70, [225, 225, 100]);
        easeAll(a1Sc, 84, 84);
        a1Pos.setValueAtTime(0.0, [1045, H / 2]);
        a1Pos.setValueAtTime(3.05, [1045, H / 2]);
        a1Pos.setValueAtTime(3.68, [1075, H / 2]);
        a1Pos.setValueAtTime(4.70, [1075, H / 2]);
        easeAll(a1Pos, 84, 84);

        // Hero Row (parented to a1Cam) — balanced 40px gaps around [ K + Start ]
        var tMeet = makeText(a1, "Hero_Meet", "Meet your", 698, 560, 56, C_BODY, F_LIGHT, -16, 0, ParagraphJustification.RIGHT_JUSTIFY);
        tMeet.parent = a1Cam;
        fade(tMeet, 0.15, 0, 0.50, 100);
        fade(tMeet, 3.05, 100, 3.42, 0);

        // Floating Soft-Glass Pill: [ (K)  + Start ]
        var pillCtrl = a1.layers.addNull();
        pillCtrl.name = "Start_Pill_Ctrl";
        pillCtrl.property("ADBE Transform Group").property("ADBE Position").setValue([868, 540]);
        pillCtrl.parent = a1Cam;

        var pillBg = makeRect(a1, "Start_Pill_BG", 868, 540, 260, 96, 26, "#F7F8FC", "#E1E5EE", 1.8);
        shadow(pillBg, "#FF2E00", 38, 14, 38);
        var pillTint = makeRect(a1, "Start_Pill_ActiveTint", 868, 540, 260, 96, 26, C_CHIP_BG, C_RED, 2.2);
        fade(pillTint, 3.70, 0, 3.92, 100);
        var fav = addFaviconK(a1, "HookFav", 782, 540, 52, true);
        var pillTx = makeText(a1, "Start_Pill_Tx", "+  Start", 894, 554, 36, C_INK, F_SEMI, -8, 0, ParagraphJustification.CENTER_JUSTIFY);

        pillBg.parent = pillCtrl; pillTint.parent = pillCtrl; fav.ctrl.parent = pillCtrl; pillTx.parent = pillCtrl;

        popScale(pillCtrl, 0.18, 70, 104, 100, 0.45);
        // Click compression at 3.95s!
        var pcSc = pillCtrl.property("ADBE Transform Group").property("ADBE Scale");
        pcSc.setValueAtTime(3.90, [100, 100, 100]);
        pcSc.setValueAtTime(3.96, [92, 92, 100]);
        pcSc.setValueAtTime(4.08, [102, 102, 100]);
        easeAll(pcSc, 55, 55);

        // Vermilion click ripple ring
        var rip = makeCircle(a1, "Click_Ripple", 868, 540, 50, null, C_RED, 2.5);
        rip.parent = a1Cam;
        var rSc = rip.property("ADBE Transform Group").property("ADBE Scale");
        rSc.setValueAtTime(3.95, [80, 80, 100]);
        rSc.setValueAtTime(4.45, [340, 340, 100]);
        easeAll(rSc, 82, 82);
        fade(rip, 3.94, 0, 3.97, 85);
        fade(rip, 4.10, 85, 4.46, 0);

        // Slot-Cycling Accent Role Words (right of pill, inside crisp vertical Track Matte!)
        var slotMatte = makeRect(a1, "Slot_Matte", 1298, 540, 520, 86, 0, C_WHITE, null, 0);
        slotMatte.parent = a1Cam;

        var roles = [
            { txt: "designer",    t0: 0.42, t1: 1.08, col: C_ORANGE },
            { txt: "developer",   t0: 1.02, t1: 1.68, col: C_RED },
            { txt: "AI builder",  t0: 1.62, t1: 2.28, col: C_ORANGE },
            { txt: "storyteller", t0: 2.22, t1: 3.25, col: C_RED }
        ];
        for (var ri = 0; ri < roles.length; ri++) {
            var rl = roles[ri];
            var wl = makeText(a1, "Role_" + ri, rl.txt, 1038, 560, 56, rl.col, F_BOLD, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
            // Animate Position in COMP space BEFORE parenting to a1Cam!
            var wp = wl.property("ADBE Transform Group").property("ADBE Position");
            wp.setValueAtTime(rl.t0, [1038, 630]);
            wp.setValueAtTime(rl.t0 + 0.24, [1038, 560]);
            if (ri < roles.length - 1) {
                wp.setValueAtTime(rl.t1 - 0.16, [1038, 560]);
                wp.setValueAtTime(rl.t1 + 0.08, [1038, 490]);
            }
            easeAll(wp, 84, 84);
            wl.parent = a1Cam;
            wl.setTrackMatte(slotMatte, TrackMatteType.ALPHA);
            fade(wl, rl.t0, 0, rl.t0 + 0.12, 100);
            if (ri < roles.length - 1) fade(wl, rl.t1 - 0.10, 100, rl.t1 + 0.05, 0);
            else fade(wl, 3.05, 100, 3.38, 0);
        }

        // Vector cursor glides in and clicks [ (K) + Start ] at 3.95s! (Animate BEFORE parenting!)
        var cur1 = makeCursor(a1, "Cursor_A1", 1040, 650);
        move(cur1, 3.38, [1040, 650], 3.86, [922, 558], 80, 80);
        var c1sc = cur1.property("ADBE Transform Group").property("ADBE Scale");
        c1sc.setValueAtTime(3.92, [100, 100, 100]);
        c1sc.setValueAtTime(3.96, [82, 82, 100]);
        c1sc.setValueAtTime(4.06, [100, 100, 100]);
        easeAll(c1sc, 50, 50);
        cur1.parent = a1Cam;
        fade(cur1, 3.36, 0, 3.50, 100);

        // Minimal top-left eyebrow note
        var a1Sub = makeText(a1, "A1_TopTag", "KISHORE S  ·  PORTFOLIO SHOWREEL 2026", W / 2, 118, 15, C_MUTED, F_SEMI, 220, 0, ParagraphJustification.CENTER_JUSTIFY);
        fade(a1Sub, 0.25, 0, 0.70, 85);
        fade(a1Sub, 2.95, 85, 3.30, 0);

        // =====================================================================
        // ACT 02 — DROPDOWN -> CHEVRON WIPE -> TYPEWRITER PROMPT (4.5s -> 9.5s)
        // Google Vids signature 4.5s-9.5s sequence!
        // =====================================================================
        var a2 = proj.items.addComp("ACT_02_PROMPT", W, H, 1, 5.2, FPS);
        a2.parentFolder = fActs;
        a2.motionBlur = true; a2.shutterAngle = 180;

        a2.layers.add(bgLight);

        // Part A (0.0s -> 1.45s): Crisp SaaS Dropdown Menu cascading beneath [ (K) + Start ]
        var ddCtrl = a2.layers.addNull();
        ddCtrl.name = "Dropdown_Ctrl";
        ddCtrl.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);

        var ddFav = addFaviconK(a2, "DropFav", 856, 212, 46, true);
        var ddTop = makeRect(a2, "DD_TopPill", 960, 212, 310, 82, 22, C_CHIP_BG, C_RED, 2.0);
        var ddTopTx = makeText(a2, "DD_TopTx", "+  Start", 988, 224, 30, C_INK, F_SEMI, 0, 0, ParagraphJustification.CENTER_JUSTIFY);
        ddTop.parent = ddCtrl; ddFav.ctrl.parent = ddCtrl; ddTopTx.parent = ddCtrl;

        var ddBox = makeRect(a2, "DD_Panel", 960, 496, 560, 430, 24, C_WHITE, C_LINE, 1.8);
        shadow(ddBox, "#0F172A", 38, 22, 48);
        ddBox.parent = ddCtrl;

        // Highlight active row on hover
        var ddHl = makeRect(a2, "DD_Hover", 960, 386, 520, 74, 14, C_CHIP_BG, null, 0);
        ddHl.parent = ddCtrl;
        fade(ddHl, 0.35, 0, 0.55, 100);

        var ddItems = [
            { num: "01", label: "GroomupApp",          sub: "E-Commerce · Full-Stack", y: 386 },
            { num: "02", label: "MenuAR",              sub: "QR Augmented Reality",    y: 472 },
            { num: "03", label: "Hershey's Milkshake", sub: "3D Product Showcase",     y: 558 },
            { num: "04", label: "Journey Car Rentals", sub: "Booking Platform · 24/7", y: 644 }
        ];
        for (var di = 0; di < ddItems.length; di++) {
            var it = ddItems[di];
            var dot = makeCircle(a2, "DD_Dot_" + di, 742, it.y, 11, di === 0 ? C_RED : "#FDBA9F", null, 0);
            var lb  = makeText(a2, "DD_Lbl_" + di, it.label, 774, it.y + 4, 28, C_INK, di === 0 ? F_BOLD : F_SEMI, -10, 0, ParagraphJustification.LEFT_JUSTIFY);
            var sb  = makeText(a2, "DD_Sub_" + di, it.sub, 1200, it.y + 4, 15.5, C_MUTED, F_REG, 10, 0, ParagraphJustification.RIGHT_JUSTIFY);
            dot.parent = ddCtrl; lb.parent = ddCtrl; sb.parent = ddCtrl;
            fade(dot, 0.08 + di * 0.06, 0, 0.24 + di * 0.06, 100);
            fade(lb, 0.08 + di * 0.06, 0, 0.24 + di * 0.06, 100);
            fade(sb, 0.12 + di * 0.06, 0, 0.28 + di * 0.06, 100);
        }
        popScale(ddBox, 0.0, 92, 101, 100, 0.34);

        // Hide Part A children cleanly as chevron wipe passes (in AE, Null outPoint doesn't hide children!)
        var ddKill = [ddTop, ddFav.sq, ddFav.k, ddTopTx, ddBox, ddHl];
        for (var dk = 0; dk < ddKill.length; dk++) ddKill[dk].outPoint = 1.68;

        // Cursor clicks row 01 (animate in comp space BEFORE parenting!)
        var cur2 = makeCursor(a2, "Cursor_A2", 1080, 560);
        move(cur2, 0.18, [1080, 560], 0.72, [964, 392], 82, 82);
        var c2sc = cur2.property("ADBE Transform Group").property("ADBE Scale");
        c2sc.setValueAtTime(0.92, [100, 100, 100]);
        c2sc.setValueAtTime(0.96, [82, 82, 100]);
        c2sc.setValueAtTime(1.06, [100, 100, 100]);
        easeAll(c2sc, 50, 50);
        cur2.parent = ddCtrl;
        cur2.outPoint = 1.68;

        // Also clip dropdown items outPoint
        for (var d2 = 1; d2 <= a2.numLayers; d2++) {
            if (a2.layer(d2).name.indexOf("DD_") === 0) a2.layer(d2).outPoint = 1.68;
        }
        ddCtrl.outPoint = 1.68;

        // Part C (1.75s -> 5.2s): Google Vids Luminous Typewriter Prompt Pill w/ Tall Blinking Caret!
        var pGlow = a2.layers.add(bgPastel);
        pGlow.name = "Prompt_Pastel_Aura";
        pGlow.inPoint = 1.60;
        fade(pGlow, 1.60, 0, 2.05, 100);

        var promptPill = makeRect(a2, "Prompt_Pill_Outer", W / 2, H / 2, 1460, 224, 112, C_WHITE, C_PEACH, 4.0);
        shadow(promptPill, C_RED, 42, 24, 80);
        promptPill.inPoint = 1.65;
        popScale(promptPill, 1.68, 86, 102, 100, 0.45);

        // Prompt Text: "First, we need an  idea -> direction -> standout product"
        var pPrefix = makeText(a2, "Prompt_Pre", "First, we need to", 318, H / 2 + 24, 62, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
        pPrefix.inPoint = 1.75;
        fade(pPrefix, 1.78, 0, 2.15, 100);

        // Animated typed phrase 1 -> 2 -> 3 (exact matte width == text width for dead-accurate caret!)
        var pWords = [
            { str: "spark an idea",       t0: 2.05, t1: 3.10, col: C_RED,    mw: 386 },
            { str: "shape the direction", t0: 3.05, t1: 4.10, col: C_ORANGE, mw: 576 },
            { str: "build real software", t0: 4.05, t1: 5.20, col: C_RED,    mw: 562 }
        ];
        for (var pw = 0; pw < pWords.length; pw++) {
            var pwo = pWords[pw];
            var wl2 = makeText(a2, "Prompt_Word_" + pw, pwo.str, 814, H / 2 + 24, 64, pwo.col, F_BOLD, -22, 0, ParagraphJustification.LEFT_JUSTIFY);
            wl2.inPoint = pwo.t0;
            wl2.outPoint = pwo.t1;
            var wMat = makeRect(a2, "PW_Matte_" + pw, 814 + pwo.mw / 2, H / 2, pwo.mw, 110, 0, C_WHITE, null, 0);
            wMat.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-pwo.mw / 2, 0]);
            wMat.property("ADBE Transform Group").property("ADBE Position").setValue([814, H / 2]);
            wMat.inPoint = pwo.t0; wMat.outPoint = pwo.t1;
            var wmSc = wMat.property("ADBE Transform Group").property("ADBE Scale");
            wmSc.setValueAtTime(pwo.t0, [0, 100, 100]);
            wmSc.setValueAtTime(pwo.t0 + 0.55, [100, 100, 100]);
            easeAll(wmSc, 72, 72);
            wl2.setTrackMatte(wMat, TrackMatteType.ALPHA);
        }

        // Tall Signature Vermilion Caret locked to exact right edge of revealed text!
        var caret = makeRect(a2, "Prompt_Caret", 822, H / 2 + 2, 6, 84, 3, C_RED, null, 0);
        caret.inPoint = 1.85;
        var carP = caret.property("ADBE Transform Group").property("ADBE Position");
        carP.setValueAtTime(2.05, [820, H / 2 + 2]);
        carP.setValueAtTime(2.60, [814 + 386 + 10, H / 2 + 2]);
        carP.setValueAtTime(3.04, [814 + 386 + 10, H / 2 + 2]);
        carP.setValueAtTime(3.05, [820, H / 2 + 2]);
        carP.setValueAtTime(3.60, [814 + 576 + 10, H / 2 + 2]);
        carP.setValueAtTime(4.04, [814 + 576 + 10, H / 2 + 2]);
        carP.setValueAtTime(4.05, [820, H / 2 + 2]);
        carP.setValueAtTime(4.60, [814 + 562 + 10, H / 2 + 2]);
        easeAll(carP, 72, 72);
        caret.property("ADBE Transform Group").property("ADBE Opacity").expression =
            "Math.sin(time * 14) > -0.25 ? 100 : 15;";

        // Subtle caption above pill
        var pCap = makeText(a2, "Prompt_Cap", "FROM BRIEF TO SHIPPED PRODUCT  ·  DESIGN + CODE + AI", W / 2, H / 2 - 156, 16, C_MUTED, F_SEMI, 220, 0, ParagraphJustification.CENTER_JUSTIFY);
        pCap.inPoint = 1.90;
        fade(pCap, 1.95, 0, 2.35, 90);

        // Part B (1.28s -> 1.88s): Signature Google Vids 3-Chevron Sweep Wipe (Remapped to #FF2E00 -> #FF5C00 -> #FF9A76!)
        var chevCols = [C_CORAL, C_ORANGE, C_RED];
        for (var ch = 0; ch < 3; ch++) {
            var chPts = [[-520, -680], [520, 0], [-520, 680]];
            var cv = makePoly(a2, "Chevron_Wipe_" + ch, -600, H / 2, chPts, chevCols[ch], null, 0);
            cv.motionBlur = true;
            var tC = 1.24 + ch * 0.085;
            move(cv, tC, [-620, H / 2], tC + 0.54, [W + 660, H / 2], 78, 78);
        }

        // =====================================================================
        // ACT 03 — STACK ORBIT -> GLOSSY "Building... ✦" PILL (9.5s -> 14.5s)
        // Google Vids floating workspace cards (10-12s) -> Creating pill (14s)
        // =====================================================================
        var a3 = proj.items.addComp("ACT_03_BUILDING", W, H, 1, 5.2, FPS);
        a3.parentFolder = fActs;
        a3.motionBlur = true; a3.shutterAngle = 180;

        a3.layers.add(bgLight);
        var a3Aura = a3.layers.add(bgPastel);
        fade(a3Aura, 0.0, 40, 2.6, 100);

        // 6 Floating Capability Cards orbiting around center before snapping inward at 2.25s!
        var stackBadges = [
            { txt: "Figma",       sub: "UI / Brand",    x: 420,  y: 300, col: "#FF5C00" },
            { txt: "React",       sub: "Frontend",      x: 1500, y: 290, col: "#2563EB" },
            { txt: "Spring Boot", sub: "REST API",      x: 340,  y: 720, col: "#16A34A" },
            { txt: "MySQL",       sub: "Database",      x: 1560, y: 740, col: "#0284C7" },
            { txt: "WebAR",       sub: "3D Spatial",    x: 680,  y: 196, col: "#7C3AED" },
            { txt: "AI Systems",  sub: "Automation",    x: 1240, y: 880, col: C_RED }
        ];
        for (var sb = 0; sb < stackBadges.length; sb++) {
            var bd = stackBadges[sb];
            var bc = a3.layers.addNull();
            bc.name = "Badge_" + bd.txt;
            bc.property("ADBE Transform Group").property("ADBE Position").setValue([bd.x, bd.y]);
            var card = makeRect(a3, "Card_" + sb, bd.x, bd.y, 240, 96, 22, C_WHITE, C_LINE, 1.5);
            shadow(card, "#0F172A", 30, 14, 34);
            var bDot = makeCircle(a3, "BDot_" + sb, bd.x - 82, bd.y, 16, bd.col, null, 0);
            var bTx  = makeText(a3, "BTx_" + sb, bd.txt, bd.x - 52, bd.y - 4, 24, C_INK, F_BOLD, -8, 0, ParagraphJustification.LEFT_JUSTIFY);
            var bSub = makeText(a3, "BSub_" + sb, bd.sub, bd.x - 52, bd.y + 21, 14, C_MUTED, F_REG, 20, 0, ParagraphJustification.LEFT_JUSTIFY);
            card.parent = bc; bDot.parent = bc; bTx.parent = bc; bSub.parent = bc;

            var bPos = bc.property("ADBE Transform Group").property("ADBE Position");
            bPos.setValueAtTime(0.05 + sb * 0.06, [W / 2, H / 2]);
            bPos.setValueAtTime(0.75 + sb * 0.06, [bd.x, bd.y]);
            bPos.setValueAtTime(1.85, [bd.x, bd.y + (sb % 2 === 0 ? -18 : 18)]);
            bPos.setValueAtTime(2.38, [W / 2, H / 2]);
            easeAll(bPos, 82, 82);

            var bSc = bc.property("ADBE Transform Group").property("ADBE Scale");
            bSc.setValueAtTime(0.05 + sb * 0.06, [40, 40, 100]);
            bSc.setValueAtTime(0.72 + sb * 0.06, [100, 100, 100]);
            bSc.setValueAtTime(1.95, [100, 100, 100]);
            bSc.setValueAtTime(2.38, [25, 25, 100]);
            easeAll(bSc, 80, 80);

            card.outPoint = 2.48; bDot.outPoint = 2.48; bTx.outPoint = 2.48; bSub.outPoint = 2.48;
            bc.outPoint = 2.48;
        }

        // Center Icon: Favicon K Mark -> Click -> Glossy Vermilion "Building... ✦" Pill!
        var midFav = addFaviconK(a3, "MidFav", W / 2, H / 2, 134, true);
        popScale(midFav.ctrl, 0.0, 72, 106, 100, 0.55);
        fade(midFav.sq, 2.20, 100, 2.44, 0);
        fade(midFav.k, 2.20, 100, 2.44, 0);

        // Cursor clicks center favicon at 2.25s!
        var cur3 = makeCursor(a3, "Cursor_A3", W / 2 + 160, H / 2 + 150);
        move(cur3, 1.45, [W / 2 + 160, H / 2 + 150], 2.15, [W / 2 + 24, H / 2 + 22], 82, 82);
        fade(cur3, 1.40, 0, 1.56, 100);
        fade(cur3, 2.40, 100, 2.65, 0);

        // Glossy Vermilion-Coral "Building... ✦" Pill (masked Aurora texture!)
        var bPillMatte = makeRect(a3, "Building_Pill_Matte", W / 2, H / 2, 620, 168, 84, C_WHITE, null, 0);
        bPillMatte.inPoint = 2.28;
        var bPillBg = a3.layers.add(bgAurora);
        bPillBg.name = "Building_Pill_Aurora";
        bPillBg.inPoint = 2.28;
        bPillBg.setTrackMatte(bPillMatte, TrackMatteType.ALPHA);
        var bpSc = bPillMatte.property("ADBE Transform Group").property("ADBE Scale");
        bpSc.setValueAtTime(2.28, [26, 78, 100]);
        bpSc.setValueAtTime(2.78, [104, 104, 100]);
        bpSc.setValueAtTime(3.15, [100, 100, 100]);
        bpSc.setValueAtTime(4.80, [106, 106, 100]);
        easeAll(bpSc, 84, 84);

        var bShadow = makeRect(a3, "Building_Glow", W / 2, H / 2, 600, 152, 76, C_RED, null, 0);
        bShadow.inPoint = 2.32;
        shadow(bShadow, C_RED, 110, 26, 86);
        fade(bShadow, 2.32, 0, 2.75, 45);

        var bTx = makeText(a3, "Building_Text", "Building...", W / 2 - 28, H / 2 + 24, 72, C_WHITE, F_BOLD, -24, 0, ParagraphJustification.CENTER_JUSTIFY);
        bTx.inPoint = 2.40;
        fade(bTx, 2.40, 0, 2.74, 100);

        var spk = makeSparkle(a3, "Building_Sparkle", W / 2 + 196, H / 2 - 24, 34, C_WHITE);
        spk.inPoint = 2.44;
        spk.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "time * 95;";
        var spkSc = spk.property("ADBE Transform Group").property("ADBE Scale");
        spkSc.expression = "var s = 88 + Math.sin(time * 9) * 16; [s, s];";
        fade(spk, 2.44, 0, 2.76, 100);

        var bSub = makeText(a3, "Building_Sub", "4 SHIPPED PRODUCTS  ·  FROM CONCEPT TO PRODUCTION", W / 2, H / 2 + 148, 16, C_MUTED, F_SEMI, 220, 0, ParagraphJustification.CENTER_JUSTIFY);
        bSub.inPoint = 2.70;
        fade(bSub, 2.72, 0, 3.12, 95);

        // =====================================================================
        // ACT 04 — PROJECT 01: GROOMUPAPP (14.5s -> 22.0s = 7.5s)
        // Giant "01" Flow Serum Stencil -> SaaS Browser + Mobile + Verified Quote!
        // =====================================================================
        var a4 = proj.items.addComp("ACT_04_GROOMUP", W, H, 1, 7.7, FPS);
        a4.parentFolder = fActs;
        a4.motionBlur = true; a4.shutterAngle = 180;

        a4.layers.add(bgLight);

        // Part A: Giant Stencil "01" revealing live 1080p Flow serum video! (0.0s -> 1.85s)
        addStencilVideoCutout(a4, "01", vidF1Serum, 0.0, 1.82);

        // Part B: Full SaaS Showcase (1.70s -> 7.70s)
        var gBComp = buildBrowserPrecomp("PRE_BROWSER_GROOMUP", 1180, 700, "groomup-app.vercel.app", [
            { item: imgGHome, inT: 0.0, outT: 3.8, scrollY: [10, -28] },
            { item: imgGColl, inT: 3.4, outT: 5.7, scrollY: [12, -20] },
            { item: imgGPdp,  inT: 5.3, outT: 7.7, scrollY: [0, 0] }
        ], 7.7);
        var gPComp = buildPhonePrecomp("PRE_PHONE_GROOMUP", 296, 608, imgGMobile, 7.7);

        // Header eyebrow + project title
        var gTag = makeText(a4, "G_Tag", "01  /  E-COMMERCE PLATFORM", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var gTitle = makeText(a4, "G_Title", "GroomupApp", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        fade(gTag, 1.72, 0, 2.08, 100);
        fade(gTitle, 1.78, 0, 2.15, 100);

        // Stack chip pills top-right
        var gChips = [
            { lbl: "React",       x: 1180, w: 114 },
            { lbl: "Spring Boot", x: 1326, w: 152 },
            { lbl: "MySQL",       x: 1492, w: 120 },
            { lbl: "Razorpay",    x: 1656, w: 136 }
        ];
        for (var gc = 0; gc < gChips.length; gc++) {
            var chObj = makeChip(a4, "GChip_" + gc, gChips[gc].x, 146, gChips[gc].w, 46, gChips[gc].lbl, C_WHITE, C_INK, C_LINE, 16);
            popScale(chObj.ctrl, 1.90 + gc * 0.08, 70, 104, 100, 0.36);
            fade(chObj.bg, 1.90 + gc * 0.08, 0, 2.14 + gc * 0.08, 100);
            fade(chObj.tx, 1.90 + gc * 0.08, 0, 2.14 + gc * 0.08, 100);
        }

        // Browser + Floating Mobile
        var gBrowserL = a4.layers.add(gBComp);
        gBrowserL.name = "Groomup_Browser";
        gBrowserL.inPoint = 1.65;
        shadow(gBrowserL, "#0F172A", 42, 24, 54);
        move(gBrowserL, 1.65, [760, 620], 2.28, [720, 560], 84, 84);
        fade(gBrowserL, 1.65, 0, 2.02, 100);

        var gPhoneL = a4.layers.add(gPComp);
        gPhoneL.name = "Groomup_Mobile";
        gPhoneL.inPoint = 2.05;
        shadow(gPhoneL, "#0F172A", 52, 26, 56);
        move(gPhoneL, 2.05, [1520, 690], 2.65, [1490, 556], 84, 84);
        fade(gPhoneL, 2.05, 0, 2.38, 100);

        // Real Client Quote Toast (verbatim from portfolio_bundle.js!)
        addQuoteToast(a4, "GroomupQuote",
            "\"Very professional and more than satisfied with the result.\"",
            "Harisanthosh  ·  CEO, Groomup",
            660, 962, 680, 2.90, 7.35);

        // =====================================================================
        // ACT 05 — PROJECT 02: MENUAR (22.0s -> 28.5s = 6.5s)
        // Giant "02" Flow Burger AR Stencil -> Mobile AR + Highlight Script Panel
        // =====================================================================
        var a5 = proj.items.addComp("ACT_05_MENUAR", W, H, 1, 6.7, FPS);
        a5.parentFolder = fActs;
        a5.motionBlur = true; a5.shutterAngle = 180;

        a5.layers.add(bgLight);
        addStencilVideoCutout(a5, "02", vidF2Burger, 0.0, 1.82);

        // Soft desktop card floating behind right side
        var mBComp = buildBrowserPrecomp("PRE_BROWSER_MENUAR", 920, 546, "menu-ar-tau.vercel.app/restaurant", [
            { item: imgMDesk, inT: 0.0, outT: 6.7, scrollY: [10, -14] }
        ], 6.7);
        var mDeskL = a5.layers.add(mBComp);
        mDeskL.name = "MenuAR_Desktop_BG";
        mDeskL.inPoint = 1.75;
        shadow(mDeskL, "#0F172A", 28, 18, 46);
        move(mDeskL, 1.75, [1390, 620], 2.40, [1310, 540], 82, 82);
        fade(mDeskL, 1.75, 0, 2.15, 100);

        // Header
        var mTag = makeText(a5, "M_Tag", "02  /  AUGMENTED REALITY EXPERIENCE", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var mTitle = makeText(a5, "M_Title", "MenuAR", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        fade(mTag, 1.72, 0, 2.08, 100);
        fade(mTitle, 1.78, 0, 2.14, 100);

        // Left: Crisp Smartphone AR Mockup
        var mPComp = buildPhonePrecomp("PRE_PHONE_MENUAR", 336, 690, imgMMobile, 6.7);
        var mPhoneL = a5.layers.add(mPComp);
        mPhoneL.name = "MenuAR_Mobile";
        mPhoneL.inPoint = 1.85;
        shadow(mPhoneL, "#0F172A", 54, 28, 58);
        move(mPhoneL, 1.85, [340, 720], 2.48, [340, 594], 84, 84);
        fade(mPhoneL, 1.85, 0, 2.20, 100);

        // AR Scan Corner Frame accent around phone!
        var scanCorners = [
            [[148, 284], [148, 232], [200, 232]],
            [[532, 284], [532, 232], [480, 232]],
            [[148, 904], [148, 956], [200, 956]],
            [[532, 904], [532, 956], [480, 956]]
        ];
        for (var sc_i = 0; sc_i < scanCorners.length; sc_i++) {
            var sl = a5.layers.addShape();
            sl.name = "AR_Corner_" + sc_i;
            var sg = sl.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var sc2 = sg.property("ADBE Vectors Group");
            sc2.addProperty("ADBE Vector Shape - Group");
            var sst = sc2.addProperty("ADBE Vector Graphic - Stroke");
            sst.property("ADBE Vector Stroke Color").setValue(hex(C_RED));
            sst.property("ADBE Vector Stroke Width").setValue(4.0);
            sst.property("ADBE Vector Stroke Line Cap").setValue(2);
            sst.property("ADBE Vector Stroke Line Join").setValue(2);
            var shp = new Shape(); shp.vertices = scanCorners[sc_i]; shp.closed = false;
            sc2.property("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shp);
            sl.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0]);
            fade(sl, 2.30, 0, 2.65, 90);
        }

        // Google Vids Signature Highlight Script/Spec Panel (32s-35s reference!)
        var specCard = makeRect(a5, "MenuAR_Spec_Card", 880, 614, 540, 400, 24, C_WHITE, C_LINE, 1.8);
        shadow(specCard, "#0F172A", 36, 20, 46);
        fade(specCard, 2.20, 0, 2.55, 100);
        popScale(specCard, 2.20, 92, 101, 100, 0.42);

        var specHdr = makeText(a5, "Spec_Hdr", "Interactive Spec", 648, 468, 22, C_MUTED, F_SEMI, 20, 0, ParagraphJustification.LEFT_JUSTIFY);
        specHdr.inPoint = 2.25;
        fade(specHdr, 2.25, 0, 2.55, 100);
        var specLines = [
            { pre: "QR-based ",      hl: "AR Restaurant Menu", t: 2.55, y: 544 },
            { pre: "View dishes in ", hl: "3D & WebAR",        t: 3.15, y: 616 },
            { pre: "Built for ",      hl: "Zero App Install",  t: 3.75, y: 688 }
        ];
        for (var sp_i = 0; sp_i < specLines.length; sp_i++) {
            var sln = specLines[sp_i];
            var barH = makeRect(a5, "HL_Bar_" + sp_i, 895, sln.y - 10, 440, 48, 8, C_CHIP_BG, null, 0);
            barH.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-220, 0]);
            barH.property("ADBE Transform Group").property("ADBE Position").setValue([648, sln.y - 10]);
            var bhSc = barH.property("ADBE Transform Group").property("ADBE Scale");
            bhSc.setValueAtTime(sln.t, [0, 100, 100]);
            bhSc.setValueAtTime(sln.t + 0.36, [100, 100, 100]);
            easeAll(bhSc, 82, 82);

            var l1 = makeText(a5, "SP_Pre_" + sp_i, sln.pre + sln.hl, 658, sln.y, 26, C_INK, F_SEMI, -10, 0, ParagraphJustification.LEFT_JUSTIFY);
            fade(l1, sln.t - 0.12, 0, sln.t + 0.18, 100);
        }
        var mCap = makeText(a5, "Spec_Foot", "Bridging physical dining & digital software.", 658, 764, 17, C_RED, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        fade(mCap, 4.25, 0, 4.65, 100);

        // =====================================================================
        // ACT 06 — PROJECT 03: HERSHEY'S MILKSHAKE (28.5s -> 34.5s = 6.0s)
        // Google Vids Floating Gradient Orbs Wipe -> Liquid Splash + Ivory PDP + Stat Pills!
        // =====================================================================
        var a6 = proj.items.addComp("ACT_06_HERSHEY", W, H, 1, 6.2, FPS);
        a6.parentFolder = fActs;
        a6.motionBlur = true; a6.shutterAngle = 180;

        a6.layers.add(bgLight);

        // Smooth Orbiting Cocoa / Vermilion / Peach Orbs Wipe (0.0s -> 1.35s)
        var orbs = [
            { x0: -260, y0: 260, x1: 2220, y1: 260, r: 220, col: "#5C2C16" },
            { x0: 2200, y0: 540, x1: -280, y1: 540, r: 260, col: C_RED },
            { x0: -240, y0: 820, x1: 2240, y1: 820, r: 210, col: C_ORANGE },
            { x0: 2140, y0: 220, x1: -240, y1: 720, r: 170, col: "#FDB49A" }
        ];
        for (var oi = 0; oi < orbs.length; oi++) {
            var ob = orbs[oi];
            var oL = makeCircle(a6, "Orb_" + oi, ob.x0, ob.y0, ob.r, ob.col, null, 0);
            oL.motionBlur = true;
            move(oL, oi * 0.06, [ob.x0, ob.y0], 0.92 + oi * 0.06, [ob.x1, ob.y1], 72, 72);
            oL.outPoint = 1.25;
        }

        // Header
        var hTag = makeText(a6, "H_Tag", "03  /  INTERACTIVE PRODUCT SHOWCASE", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var hTitle = makeText(a6, "H_Title", "Hershey's Milkshake", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        fade(hTag, 0.55, 0, 0.95, 100);
        fade(hTitle, 0.62, 0, 1.02, 100);

        // Main Hero Editorial Showcase Browser
        var hBComp = buildBrowserPrecomp("PRE_BROWSER_HERSHEY", 1400, 748, "product-site-hershey.vercel.app", [
            { item: imgHSplash, inT: 0.0, outT: 3.1, scrollY: [0, -10] },
            { item: imgHScroll, inT: 2.75, outT: 4.5, scrollY: [10, -14] },
            { item: imgHPdp,    inT: 4.15, outT: 6.2, scrollY: [8, -12] }
        ], 6.2);
        var hBrowserL = a6.layers.add(hBComp);
        hBrowserL.name = "Hershey_Browser";
        hBrowserL.inPoint = 0.62;
        shadow(hBrowserL, "#2D160B", 46, 26, 60);
        move(hBrowserL, 0.62, [W / 2, 660], 1.24, [W / 2, 578], 84, 84);
        popScale(hBrowserL, 0.62, 92, 101, 100, 0.66);
        fade(hBrowserL, 0.62, 0, 0.96, 100);

        // Popping SaaS Spec Stat Pills right over bottom-edge margin (verified site copy!)
        var hStats = [
            { lbl: "0% DAIRY",     x: 420,  w: 170, bg: C_WHITE, col: C_INK,   t: 1.55 },
            { lbl: "12g PROTEIN",  x: 640,  w: 205, bg: C_RED,   col: C_WHITE, t: 1.72 },
            { lbl: "100% COCOA",   x: 890,  w: 205, bg: C_WHITE, col: C_INK,   t: 1.89 },
            { lbl: "COLD-CRAFTED", x: 1152, w: 220, bg: C_DARK_UI, col: C_WHITE, t: 2.06 }
        ];
        for (var hs = 0; hs < hStats.length; hs++) {
            var st = hStats[hs];
            var hc = makeChip(a6, "HStat_" + hs, st.x, 962, st.w, 54, st.lbl, st.bg, st.col, st.bg === C_WHITE ? C_LINE : null, 17);
            popScale(hc.ctrl, st.t, 60, 106, 100, 0.36);
            fade(hc.bg, st.t, 0, st.t + 0.16, 100);
            fade(hc.tx, st.t, 0, st.t + 0.16, 100);
        }

        // =====================================================================
        // ACT 07 — PROJECT 04: JOURNEY CAR RENTALS (34.5s -> 41.0s = 6.5s)
        // Giant "04" Flow Sedan Stencil -> Booking UI + Mobile + Babu Quote!
        // =====================================================================
        var a7 = proj.items.addComp("ACT_07_JOURNEY", W, H, 1, 6.7, FPS);
        a7.parentFolder = fActs;
        a7.motionBlur = true; a7.shutterAngle = 180;

        a7.layers.add(bgLight);
        addStencilVideoCutout(a7, "04", vidF4Sedan, 0.0, 1.82);

        var jTag = makeText(a7, "J_Tag", "04  /  BOOKING & DISPATCH PLATFORM", 120, 108, 16, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        var jTitle = makeText(a7, "J_Title", "Journey Car Rentals", 120, 174, 64, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        fade(jTag, 1.72, 0, 2.08, 100);
        fade(jTitle, 1.78, 0, 2.14, 100);

        // Route + Coverage chips top-right
        var jC1 = makeChip(a7, "JRoute", 1368, 146, 290, 46, "Coimbatore → Ooty · 86 km", C_CHIP_BG, C_RED, C_RED, 15.5);
        var jC2 = makeChip(a7, "JCov",   1674, 146, 260, 46, "TN · KL · KA · AP · PY", C_WHITE, C_INK, C_LINE, 15.5);
        popScale(jC1.ctrl, 1.92, 70, 104, 100, 0.36);
        popScale(jC2.ctrl, 2.04, 70, 104, 100, 0.36);

        var jBComp = buildBrowserPrecomp("PRE_BROWSER_JOURNEY", 1180, 700, "journeycarrentals.in", [
            { item: imgJHome,  inT: 0.0, outT: 4.1, scrollY: [10, -24] },
            { item: imgJFleet, inT: 3.7, outT: 6.7, scrollY: [12, -20] }
        ], 6.7);
        var jPComp = buildPhonePrecomp("PRE_PHONE_JOURNEY", 296, 608, imgJMobile, 6.7);

        var jBrowserL = a7.layers.add(jBComp);
        jBrowserL.name = "Journey_Browser";
        jBrowserL.inPoint = 1.65;
        shadow(jBrowserL, "#0F172A", 42, 24, 54);
        move(jBrowserL, 1.65, [760, 620], 2.28, [720, 560], 84, 84);
        fade(jBrowserL, 1.65, 0, 2.02, 100);

        var jPhoneL = a7.layers.add(jPComp);
        jPhoneL.name = "Journey_Mobile";
        jPhoneL.inPoint = 2.00;
        shadow(jPhoneL, "#0F172A", 52, 26, 56);
        move(jPhoneL, 2.00, [1520, 690], 2.60, [1490, 556], 84, 84);
        fade(jPhoneL, 2.00, 0, 2.34, 100);

        // Verified Client Quote (verbatim from portfolio_bundle.js!)
        addQuoteToast(a7, "JourneyQuote",
            "\"Top-notch architecture & intelligent automation. Highly recommend.\"",
            "Babu  ·  Founder, Journey Car Rentals",
            660, 962, 740, 2.85, 6.45);

        // =====================================================================
        // ACT 08 — WAVEFORM -> COLLAGE -> PLAY PILL -> FAVICON END-CARD (41.0s -> 48.0s)
        // Google Vids 46s + 58s + 76s + 86s iconic closing!
        // =====================================================================
        var a8 = proj.items.addComp("ACT_08_FINALE", W, H, 1, 7.0, FPS);
        a8.parentFolder = fActs;
        a8.motionBlur = true; a8.shutterAngle = 180;

        // Part A (0.0s -> 1.5s): Full-bleed Vermilion Waveform Equalizer!
        var wBg = a8.layers.add(bgAurora);
        wBg.name = "Wave_Aurora_BG";
        wBg.outPoint = 1.55;
        fade(wBg, 1.28, 100, 1.54, 0);

        var barCount = 16;
        for (var bi = 0; bi < barCount; bi++) {
            var bx = 360 + bi * 80;
            var wb = makeRect(a8, "WaveBar_" + bi, bx, H / 2, 34, 280, 17, C_WHITE, null, 0);
            wb.outPoint = 1.52;
            wb.property("ADBE Transform Group").property("ADBE Scale").expression =
                "var ph = " + (bi * 0.55) + ";" +
                "var e = Math.abs(Math.sin(time * 9.5 + ph)) * 0.72 + Math.abs(Math.cos(time * 5.2 - ph * 0.7)) * 0.28;" +
                "[100, 26 + e * 96];";
            fade(wb, 0.0, 0, 0.16, 95);
            fade(wb, 1.24, 95, 1.48, 0);
        }
        var wTxt = makeText(a8, "Wave_Tagline", "Idea.  Design.  Code.  Published.", W / 2, H / 2 + 230, 38, C_WHITE, F_BOLD, 16, 0, ParagraphJustification.CENTER_JUSTIFY);
        wTxt.outPoint = 1.52;
        fade(wTxt, 0.12, 0, 0.34, 100);
        fade(wTxt, 1.24, 100, 1.48, 0);

        // Part B (1.42s -> 3.30s): Floating Multi-Project Collage Wall (Google Vids 58s!)
        var colBg = a8.layers.add(bgLight);
        colBg.inPoint = 1.38;

        var colCtrl = a8.layers.addNull();
        colCtrl.name = "Collage_Drift_Ctrl";
        colCtrl.inPoint = 1.40; colCtrl.outPoint = 3.36;
        move(colCtrl, 1.40, [W / 2 + 120, H / 2], 3.30, [W / 2 - 120, H / 2], 30, 30);

        var tiles = [
            { img: imgGHome,   x: 340,  y: 300, w: 500 },
            { img: imgHSplash, x: 900,  y: 280, w: 520 },
            { img: imgJHome,   x: 1500, y: 310, w: 540 },
            { img: imgMDesk,   x: 420,  y: 740, w: 520 },
            { img: imgGPdp,    x: 980,  y: 760, w: 480 },
            { img: imgJFleet,  x: 1540, y: 740, w: 520 }
        ];
        for (var ti = 0; ti < tiles.length; ti++) {
            var tl = tiles[ti];
            var tw = tl.w, th = Math.round(tw * 9 / 16);
            var tm = makeRect(a8, "TM_" + ti, tl.x, tl.y, tw, th, 18, C_WHITE, null, 0);
            var tim = a8.layers.add(tl.img);
            tim.property("ADBE Transform Group").property("ADBE Scale").setValue([tw / 1920 * 100, tw / 1920 * 100, 100]);
            tim.property("ADBE Transform Group").property("ADBE Position").setValue([tl.x, tl.y]);
            tim.setTrackMatte(tm, TrackMatteType.ALPHA);
            tm.parent = colCtrl; tim.parent = colCtrl;
            tm.inPoint = 1.40; tm.outPoint = 3.32;
            tim.inPoint = 1.40; tim.outPoint = 3.32;
            fade(tim, 1.40 + ti * 0.04, 0, 1.68 + ti * 0.04, 100);
            fade(tim, 2.95, 100, 3.28, 0);
        }

        // Part C (3.20s -> 4.55s): Luminous [ ▶  Let's build together ] Pill Click!
        var playCtrl = a8.layers.addNull();
        playCtrl.name = "Play_Pill_Ctrl";
        playCtrl.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
        playCtrl.inPoint = 3.20; playCtrl.outPoint = 4.58;

        var pBg = makeRect(a8, "Play_Pill_BG", W / 2, H / 2, 540, 118, 59, C_WHITE, C_PEACH, 3.0);
        shadow(pBg, C_RED, 68, 22, 64);
        var tri = makePoly(a8, "Play_Icon", W / 2 - 196, H / 2, [[-12, -16], [18, 0], [-12, 16]], C_RED, null, 0);
        var pTx = makeText(a8, "Play_Tx", "Let's build together", W / 2 + 24, H / 2 + 13, 38, C_INK, F_BOLD, -12, 0, ParagraphJustification.CENTER_JUSTIFY);
        pBg.parent = playCtrl; tri.parent = playCtrl; pTx.parent = playCtrl;
        pBg.inPoint = 3.20; pBg.outPoint = 4.58;
        tri.inPoint = 3.20; tri.outPoint = 4.58;
        pTx.inPoint = 3.20; pTx.outPoint = 4.58;

        popScale(playCtrl, 3.20, 74, 105, 100, 0.42);
        var pSc2 = playCtrl.property("ADBE Transform Group").property("ADBE Scale");
        pSc2.setValueAtTime(3.82, [100, 100, 100]);
        pSc2.setValueAtTime(3.88, [92, 92, 100]);
        pSc2.setValueAtTime(4.02, [104, 104, 100]);
        easeAll(pSc2, 55, 55);
        fade(pBg, 4.28, 100, 4.54, 0);
        fade(tri, 4.28, 100, 4.54, 0);
        fade(pTx, 4.28, 100, 4.54, 0);

        var curF = makeCursor(a8, "Cursor_Finale", W / 2 + 260, H / 2 + 160);
        curF.inPoint = 3.30; curF.outPoint = 4.45;
        move(curF, 3.35, [W / 2 + 260, H / 2 + 160], 3.78, [W / 2 + 92, H / 2 + 12], 82, 82);
        fade(curF, 3.30, 0, 3.46, 100);
        fade(curF, 4.18, 100, 4.42, 0);

        // Part D (4.45s -> 7.00s): Iconic Brand End-Card w/ Exact #FF2E00 K Favicon Mark!
        var endGlow = a8.layers.add(bgPastel);
        endGlow.inPoint = 4.42;
        fade(endGlow, 4.42, 0, 4.95, 55);

        var endFav = addFaviconK(a8, "EndFav", W / 2, 360, 118, true);
        endFav.ctrl.inPoint = 4.48;
        endFav.sq.inPoint = 4.48;
        endFav.k.inPoint = 4.48;
        popScale(endFav.ctrl, 4.48, 60, 108, 100, 0.50);
        fade(endFav.sq, 4.48, 0, 4.74, 100);
        fade(endFav.k, 4.48, 0, 4.74, 100);

        var endName = makeText(a8, "End_Name", "Kishore S", W / 2, 520, 88, C_INK, F_BOLD, -28, 0, ParagraphJustification.CENTER_JUSTIFY);
        var endRole = makeText(a8, "End_Role", "AI Software Developer  ·  UI/UX Designer  ·  Full-Stack", W / 2, 586, 26, C_RED, F_SEMI, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
        var endRule = makeRect(a8, "End_Rule", W / 2, 636, 120, 3, 1.5, C_LINE, null, 0);
        var endContact = makeText(a8, "End_Contact", "kishores93425@gmail.com   ·   github.com/Kishore-s-19", W / 2, 694, 24, C_BODY, F_SEMI, 10, 0, ParagraphJustification.CENTER_JUSTIFY);
        var endUrl = makeText(a8, "End_URL", "business-portfolio-gilt.vercel.app", W / 2, 742, 20, C_MUTED, F_MONO, 40, 0, ParagraphJustification.CENTER_JUSTIFY);
        var endTrust = makeText(a8, "End_Trust", "TRUSTED BY GROOMUP  ·  JOURNEY CAR RENTALS  ·  MENMAVERICKS", W / 2, 962, 14.5, C_MUTED, F_SEMI, 200, 0, ParagraphJustification.CENTER_JUSTIFY);

        var endEls = [endName, endRole, endRule, endContact, endUrl, endTrust];
        for (var ei = 0; ei < endEls.length; ei++) {
            var el = endEls[ei];
            var et = 4.60 + ei * 0.08;
            el.inPoint = et;
            fade(el, et, 0, et + 0.36, 100);
            if (ei < 2) {
                var ep = el.property("ADBE Transform Group").property("ADBE Position");
                var rest = ep.value;
                move(el, et, [rest[0], rest[1] + 24], et + 0.45, rest, 84, 84);
            }
        }

        // =====================================================================
        // MASTER_SHOWREEL_48S (1920x1080 | 30 FPS | 48.00s)
        // =====================================================================
        var master = proj.items.addComp("MASTER_SHOWREEL_48S", W, H, 1, TOTAL_DUR, FPS);
        master.parentFolder = fActs;
        master.bgColor = hex(C_CANVAS);
        master.motionBlur = true;
        master.shutterAngle = 180;
        master.samplesPerFrame = 12;

        master.layers.addSolid(hex(C_CANVAS), "BG_Master_Base", W, H, 1);

        var sequence = [
            { comp: a1, start: 0.0,  end: 4.65, name: "ACT_01_HOOK" },
            { comp: a2, start: 4.45, end: 9.60, name: "ACT_02_PROMPT_&_CHEVRON_WIPE" },
            { comp: a3, start: 9.40, end: 14.65, name: "ACT_03_STACK_&_BUILDING" },
            { comp: a4, start: 14.45, end: 22.15, name: "ACT_04_GROOMUPAPP" },
            { comp: a5, start: 21.95, end: 28.65, name: "ACT_05_MENUAR" },
            { comp: a6, start: 28.45, end: 34.65, name: "ACT_06_HERSHEYS_MILKSHAKE" },
            { comp: a7, start: 34.45, end: 41.15, name: "ACT_07_JOURNEY_CAR_RENTALS" },
            { comp: a8, start: 40.95, end: 48.00, name: "ACT_08_WAVEFORM_&_FINALE" }
        ];
        for (var si2 = 0; si2 < sequence.length; si2++) {
            var sq = sequence[si2];
            var l = master.layers.add(sq.comp);
            l.name = sq.name;
            l.startTime = sq.start;
            l.inPoint = sq.start;
            l.outPoint = sq.end;
            if (si2 > 0) fade(l, sq.start, 0, sq.start + 0.22, 100);
        }

        // Native Stereo Soundtrack (48kHz, 118 BPM SaaS Groove + Frame-Accurate SFX!)
        var aud = master.layers.add(wavMusic);
        aud.name = "AUDIO_Master_SaaS_Stereo_48kHz";
        aud.audioEnabled = true;

        // Subtle global cinema polish adjustment layer
        var pol = master.layers.addSolid([0, 0, 0], "Polish_MicroContrast", W, H, 1);
        pol.adjustmentLayer = true;
        try {
            var bc = pol.property("ADBE Effect Parade").addProperty("ADBE Brightness & Contrast 2");
            bc.property("ADBE Brightness & Contrast 2-0002").setValue(5);
        } catch (e) {}

        // Render Queue Setup — Native H.264 MP4 @ 15 Mbps, Rec.709, Stereo Audio
        master.workAreaStart = 0;
        master.workAreaDuration = TOTAL_DUR;

        var rq = proj.renderQueue.items.add(master);
        var om = rq.outputModule(1);
        try { om.applyTemplate("H.264 - Match Render Settings - 15 Mbps"); }
        catch (e) { om.applyTemplate("High Quality"); }
        om.file = new File(OUT_MP4);

        try { master.openInViewer(); } catch (e) {}
        proj.save(new File(SAVE_AEP));
        app.endUndoGroup();
    } catch (err) {
        try {
            var ec = app.project.items.addComp("ERR_L" + err.line, 320, 180, 1, 1, 30);
            ec.comment = err.toString();
            var em = err.message.replace(/[^a-zA-Z0-9_]/g, "_").substring(0, 42);
            app.project.save(new File(AE_DIR + "/previews/FULL_ERR_L" + err.line + "_" + em + ".aep"));
        } catch (e2) {}
    }
})();
