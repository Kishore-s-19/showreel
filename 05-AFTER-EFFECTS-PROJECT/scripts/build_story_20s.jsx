/*
 * build_story_20s.jsx
 * FINAL TIGHT 20-SECOND SAAS STORYTELLING SHOWREEL — Adobe After Effects 2027
 * Incorporates ALL user revisions:
 *   1. Exact 20.00s runtime (600 frames @ 30 FPS, 1920x1080, Rec.709, H.264 MP4 + Stereo 48kHz).
 *   2. COMPLETELY REMOVED 01/02/03/04 stencil number transitions — replaced with crisp kinetic
 *      card push, horizontal whip-slide, vertical editorial slide, and diagonal scale-swap!
 *   3. REMOVED K logo from the [+ New] button (clean minimal [+ New] pill).
 *   4. REMOVED ALL ripple rings on BOTH [+ New] click and "Creating..." button!
 *   5. 100% 1:1 CHARACTER-BY-CHARACTER Source Text typing synced to exact millisecond keystroke
 *      ticks in showreel-20s-stereo.wav — including true gradient "Groomup website"!
 *   6. ZERO avatar photos. Exact #FF2E00 K favicon used cleanly in Search Result & Outro only.
 * ES3-strict ExtendScript.
 */

(function () {
    var ROOT     = "c:/Users/Kishore/Desktop/showreel";
    var AE_DIR   = ROOT + "/05-AFTER-EFFECTS-PROJECT";
    var V2       = AE_DIR + "/assets/v2";
    var V3       = AE_DIR + "/assets/v3";
    var V4       = AE_DIR + "/assets/v4";
    var SAVE_AEP = AE_DIR + "/Kishore-Developer-Showreel.aep";
    var OUT_MP4  = ROOT + "/07-FINAL-EXPORT/Kishore-Developer-Showreel.mp4";

    try {
        app.beginUndoGroup("Build Kishore 20s Showreel");
        try { if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (ce) {}
        app.newProject();
        var proj = app.project;
        proj.bitsPerChannel = 8;
        try { proj.expressionEngine = "javascript-1.0"; } catch (e) {}

        var W = 1920, H = 1080, FPS = 30, TOTAL_DUR = 20.0;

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

        var F_BOLD  = ["SegoeUI-Bold", "Arial-BoldMT"];
        var F_SEMI  = ["SegoeUI-Semibold", "SegoeUI-Bold", "Arial-BoldMT"];
        var F_REG   = ["SegoeUI", "ArialMT"];
        var F_LIGHT = ["SegoeUI-Light", "SegoeUI", "ArialMT"];
        var F_MONO  = ["Consolas", "CourierNewPSMT"];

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
            } else { sc.setValueAtTime(t0 + dur, [s1, s1, 100]); }
            easeAll(sc, 80, 80);
            return sc;
        }
        function clickBounce(l, tClick) {
            var sc = l.property("ADBE Transform Group").property("ADBE Scale");
            sc.setValueAtTime(tClick - 0.04, [100, 100, 100]);
            sc.setValueAtTime(tClick, [90, 90, 100]);
            sc.setValueAtTime(tClick + 0.10, [103, 103, 100]);
            sc.setValueAtTime(tClick + 0.18, [100, 100, 100]);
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
            td.fontSize = size; td.fillColor = hex(colorHex);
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
        function addDirectionalBlur(l, angle) {
            var fx = l.property("ADBE Effect Parade").addProperty("ADBE Motion Blur");
            fx.property("ADBE Motion Blur-0001").setValue(angle);
            fx.property("ADBE Motion Blur-0002").setValue(0);
            return fx;
        }
        // EXACT linear char-by-char typing expression matching Python typing_times(text, t0, t1)!
        function applyCharType(textLayer, str, t0, t1) {
            var escaped = str.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
            textLayer.property("ADBE Text Properties").property("ADBE Text Document").expression =
                'var s = "' + escaped + '";' +
                'var t0 = ' + t0 + ', t1 = ' + t1 + ';' +
                'if (time < t0) "";' +
                'else if (time >= t1) s;' +
                'else s.substring(0, Math.min(s.length, Math.floor((time - t0) / (t1 - t0) * s.length) + 1));';
        }
        // Caret expression locked pixel-accurately to the live rendered width of targetLayer!
        function attachCaretToText(caretLayer, targetTextLayer, padX, yOffset) {
            caretLayer.property("ADBE Transform Group").property("ADBE Position").expression =
                'var t = thisComp.layer("' + targetTextLayer.name + '");' +
                'var r = t.sourceRectAtTime(time, false);' +
                'var x = t.transform.position[0] + r.left + r.width + ' + padX + ';' +
                '[x, t.transform.position[1] + (' + yOffset + ')];';
            caretLayer.property("ADBE Transform Group").property("ADBE Opacity").expression =
                'Math.sin(time * 16) > -0.25 ? 100 : 12;';
        }
        function addFaviconK(comp, prefix, cx, cy, sz, useShadow) {
            var ctrl = comp.layers.addNull(); ctrl.name = prefix + "_Ctrl";
            ctrl.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var sq = makeRect(comp, prefix + "_Sq", cx, cy, sz, sz, sz * 0.20, C_RED, null, 0);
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
            var g = comp.layers.addNull(); g.name = name + "_Ctrl";
            g.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy]);
            var bg = makeRect(comp, name + "_BG", cx, cy, w, h, h * 0.5, bgHex, borderHex, borderHex ? 1.5 : 0);
            shadow(bg, "#0F172A", 22, 6, 18);
            var tx = makeText(comp, name + "_Tx", label, cx, cy + (fs || 16) * 0.35, fs || 16, txtHex, F_SEMI, 14, 0, ParagraphJustification.CENTER_JUSTIFY);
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
                if (i > 0) fade(l, s.inT, 0, s.inT + 0.25, 100);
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
            move(il, 0, [pw/2, ph/2 + 20], dur, [pw/2, ph/2 - 18], 45, 45);
            il.setTrackMatte(sm, TrackMatteType.ALPHA);
            makeRect(c, "Island", pw/2, pad+20, 86, 22, 11, "#0B0C0F", null, 0);
            return c;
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
        var imgGMob   = imp(V2, "groomup_mobile.png", fAssets);

        var imgMDesk  = imp(V2, "menuar_desktop.png", fAssets);
        var imgMMob   = imp(V2, "menuar_mobile.png", fAssets);

        var imgHSpl   = imp(V2, "hershey_splash.png", fAssets);
        var imgHPdp   = imp(V2, "hershey_pdp.png", fAssets);

        var imgJHome  = imp(V2, "journey_home.png", fAssets);
        var imgJFleet = imp(V2, "journey_fleet.png", fAssets);
        var imgJMob   = imp(V2, "journey_mobile.png", fAssets);

        var wavAudio  = imp(V4, "showreel-20s-stereo.wav", fAssets);

        // =====================================================================
        // MASTER_SHOWREEL_20S (1920x1080 | 30 FPS | 20.00s | 600 frames)
        // Built directly on global time so every SFX timestamp aligns to the exact frame!
        // =====================================================================
        var m = proj.items.addComp("MASTER_SHOWREEL_20S", W, H, 1, TOTAL_DUR, FPS);
        m.parentFolder = fActs;
        m.bgColor = hex(C_CANVAS);
        m.motionBlur = true; m.shutterAngle = 180; m.samplesPerFrame = 12;

        m.layers.addSolid(hex(C_CANVAS), "BG_Base", W, H, 1);

        // ---------------------------------------------------------------------
        // SCENE 1 (0.00s -> 2.95s): "Meet your [ + New ] developer/designer/storyteller/producer"
        // NO K logo on [+ New] button! NO ripple effect on click!
        // ---------------------------------------------------------------------
        var s1 = proj.items.addComp("SC_01_MEET_NEW", W, H, 1, 3.05, FPS);
        s1.parentFolder = fActs; s1.motionBlur = true; s1.shutterAngle = 180;
        s1.layers.add(bgLight);
        var s1Dots = s1.layers.add(bgDots); s1Dots.property("ADBE Transform Group").property("ADBE Opacity").setValue(40);

        var s1Cam = s1.layers.addNull(); s1Cam.name = "S1_Cam";
        s1Cam.property("ADBE Transform Group").property("ADBE Position").setValue([W/2, H/2]);

        var tMeet = makeText(s1, "Meet", "Meet your", 784, 560, 58, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.RIGHT_JUSTIFY);
        fade(tMeet, 0.04, 0, 0.22, 100); fade(tMeet, 1.62, 100, 1.84, 0);
        tMeet.parent = s1Cam;

        // PURE MINIMAL [+ New] PILL — NO K logo inside!
        var npC = s1.layers.addNull(); npC.name = "New_Pill_Ctrl";
        npC.property("ADBE Transform Group").property("ADBE Position").setValue([932, 540]);
        var npBg = makeRect(s1, "New_BG", 932, 540, 224, 92, 26, "#F7F8FC", "#DCE1EB", 1.8);
        shadow(npBg, "#0F172A", 28, 12, 32);
        var npAct = makeRect(s1, "New_Act", 932, 540, 224, 92, 26, C_BLUSH, C_RED, 2.2);
        fade(npAct, 2.20, 0, 2.34, 100);
        var npTx = makeText(s1, "New_Tx", "+  New", 932, 554, 38, C_INK, F_SEMI, -8, 0, ParagraphJustification.CENTER_JUSTIFY);
        npBg.parent = npC; npAct.parent = npC; npTx.parent = npC;
        popScale(npC, 0.04, 78, 104, 100, 0.30);
        clickBounce(npC, 2.38);
        npC.parent = s1Cam;

        // Role slot-cycling (exact SFX ticks: 0.16, 0.56, 0.96, 1.36!)
        var rMat = makeRect(s1, "Role_Matte", 1344, 540, 520, 90, 0, C_WHITE, null, 0);
        rMat.parent = s1Cam;
        var roles = [
            { txt: "developer",   t0: 0.16, t1: 0.56, col: C_RED },
            { txt: "designer",    t0: 0.56, t1: 0.96, col: C_ORANGE },
            { txt: "storyteller", t0: 0.96, t1: 1.36, col: C_RED },
            { txt: "producer",    t0: 1.36, t1: 1.85, col: C_ORANGE }
        ];
        for (var r1=0; r1<roles.length; r1++) {
            var ro = roles[r1];
            var wl = makeText(s1, "Role_"+r1, ro.txt, 1084, 560, 58, ro.col, F_BOLD, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
            var wp = wl.property("ADBE Transform Group").property("ADBE Position");
            wp.setValueAtTime(ro.t0 - 0.04, [1084, 626]);
            wp.setValueAtTime(ro.t0 + 0.12, [1084, 560]);
            if (r1 < roles.length - 1) {
                wp.setValueAtTime(ro.t1 - 0.06, [1084, 560]);
                wp.setValueAtTime(ro.t1 + 0.08, [1084, 492]);
            }
            easeAll(wp, 80, 80);
            wl.parent = s1Cam; wl.setTrackMatte(rMat, TrackMatteType.ALPHA);
            fade(wl, ro.t0 - 0.04, 0, ro.t0 + 0.06, 100);
            if (r1 < roles.length - 1) fade(wl, ro.t1 - 0.04, 100, ro.t1 + 0.06, 0);
            else fade(wl, 1.62, 100, 1.84, 0);
        }

        // Camera zoom-in directly onto [+ New] -> lifts for dropdown! (NO ripple!)
        var c1P = s1Cam.property("ADBE Transform Group").property("ADBE Position");
        var c1S = s1Cam.property("ADBE Transform Group").property("ADBE Scale");
        c1P.setValueAtTime(0.0, [960, 540]);
        c1P.setValueAtTime(1.80, [960, 540]);
        c1P.setValueAtTime(2.14, [1022, 540]);
        c1P.setValueAtTime(2.44, [1022, 540]);
        c1P.setValueAtTime(2.60, [992, 232]);
        easeAll(c1P, 82, 82);
        c1S.setValueAtTime(1.80, [100, 100, 100]);
        c1S.setValueAtTime(2.14, [220, 220, 100]);
        c1S.setValueAtTime(2.44, [220, 220, 100]);
        c1S.setValueAtTime(2.60, [118, 118, 100]);
        easeAll(c1S, 82, 82);

        // Dropdown opens at 2.48s -> cursor clicks Groomup at 2.78s!
        var ddB = makeRect(s1, "DD_BG", 960, 540, 560, 396, 24, C_WHITE, C_LINE, 1.8);
        shadow(ddB, "#0F172A", 38, 22, 48);
        setSpan([ddB], 2.48, 3.05); popScale(ddB, 2.48, 90, 102, 100, 0.22);
        var ddH = makeRect(s1, "DD_HL", 960, 428, 520, 70, 14, C_BLUSH, null, 0);
        setSpan([ddH], 2.60, 3.05); fade(ddH, 2.60, 0, 2.72, 100);
        var ddr = [
            {n:"Groomup website",     s:"E-Commerce", y:428},
            {n:"MenuAR · AR Menu",    s:"WebAR",      y:508},
            {n:"Hershey's Milkshake", s:"Product UI", y:588},
            {n:"Journey Car Rentals", s:"Booking",    y:668}
        ];
        for (var di=0; di<ddr.length; di++) {
            var dt = makeCircle(s1, "DD_D"+di, 742, ddr[di].y, 9, di===0?C_RED:"#FDBA9F", null, 0);
            var dl = makeText(s1, "DD_L"+di, ddr[di].n, 770, ddr[di].y+6, 26, C_INK, di===0?F_BOLD:F_SEMI, -8, 0, ParagraphJustification.LEFT_JUSTIFY);
            var ds = makeText(s1, "DD_S"+di, ddr[di].s, 1196, ddr[di].y+6, 15, C_MUTED, F_REG, 6, 0, ParagraphJustification.RIGHT_JUSTIFY);
            setSpan([dt, dl, ds], 2.49 + di*0.03, 3.05);
        }

        var cur1 = makeCursor(s1, "Cur1", 1160, 700);
        var cur1p = cur1.property("ADBE Transform Group").property("ADBE Position");
        cur1p.setValueAtTime(2.02, [1160, 700]);
        cur1p.setValueAtTime(2.33, [1014, 558]);
        cur1p.setValueAtTime(2.48, [1014, 558]);
        cur1p.setValueAtTime(2.74, [960, 434]);
        easeAll(cur1p, 80, 80);
        clickBounce(cur1, 2.38);
        var c1sc2 = cur1.property("ADBE Transform Group").property("ADBE Scale");
        c1sc2.setValueAtTime(2.74, [100,100,100]); c1sc2.setValueAtTime(2.78, [82,82,100]); c1sc2.setValueAtTime(2.86, [100,100,100]);
        fade(cur1, 2.00, 0, 2.12, 100);

        var lS1 = m.layers.add(s1); lS1.startTime = 0.0; lS1.inPoint = 0.0; lS1.outPoint = 3.02;

        // ---------------------------------------------------------------------
        // SCENE 2 (2.85s -> 5.95s): Chevron Wipe -> EXACT 1:1 Char-by-Char Prompt
        // ("Help me create a " + GRADIENT "Groomup website") -> Clean "Creating... ✦" (NO ripples!)
        // ---------------------------------------------------------------------
        var s2 = proj.items.addComp("SC_02_PROMPT_CREATING", W, H, 1, 3.30, FPS);
        s2.parentFolder = fActs; s2.motionBlur = true; s2.shutterAngle = 180;
        // NOTE: s2 starts at global 2.85s -> local time = global - 2.85!
        // So global 3.30..4.02 = local 0.45..1.17; global 4.06..4.96 = local 1.21..2.11!
        s2.layers.add(bgLight);
        var s2Aura = s2.layers.add(bgPastel); fade(s2Aura, 0.22, 0, 0.55, 100);

        var pBar = makeRect(s2, "Prompt_Pill", W/2, H/2, 1520, 206, 103, C_WHITE, C_PEACH, 4.0);
        shadow(pBar, C_RED, 44, 24, 80);
        setSpan([pBar], 0.26, 2.28); popScale(pBar, 0.26, 86, 102, 100, 0.26);
        fade(pBar, 2.06, 100, 2.24, 0);

        // Exact char-by-char prefix: "Help me create a " (local 0.45 -> 1.17 = global 3.30 -> 4.02!)
        var pPre = makeText(s2, "Prompt_Pre", "Help me create a ", 330, H/2 + 22, 60, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.LEFT_JUSTIFY);
        applyCharType(pPre, "Help me create a ", 0.45, 1.17);
        setSpan([pPre], 0.35, 2.24); fade(pPre, 2.06, 100, 2.22, 0);

        // Exact char-by-char GRADIENT phrase: "Groomup website" (local 1.21 -> 2.11 = global 4.06 -> 4.96!)
        var gMatte = makeText(s2, "Groomup_CharMatte", "Groomup website", 796, H/2 + 22, 64, C_WHITE, F_BOLD, -22, 0, ParagraphJustification.LEFT_JUSTIFY);
        applyCharType(gMatte, "Groomup website", 1.21, 2.11);
        setSpan([gMatte], 1.18, 2.24);

        var gFill = s2.layers.add(gradText);
        gFill.name = "Groomup_Gradient";
        gFill.property("ADBE Transform Group").property("ADBE Position").setValue([1092, H/2]);
        gFill.property("ADBE Transform Group").property("ADBE Scale").setValue([72, 72, 100]);
        setSpan([gFill], 1.18, 2.24);
        gFill.setTrackMatte(gMatte, TrackMatteType.ALPHA);
        fade(gFill, 2.06, 100, 2.22, 0);

        // Live tracking caret riding EXACTLY at the right edge of the typed characters!
        var carPre = makeRect(s2, "Caret_Pre", 294, H/2 + 2, 6, 82, 3, C_RED, null, 0);
        attachCaretToText(carPre, pPre, 10, -20);
        setSpan([carPre], 0.38, 1.20);

        var carGr = makeRect(s2, "Caret_Gr", 786, H/2 + 2, 6, 82, 3, C_RED, null, 0);
        attachCaretToText(carGr, gMatte, 10, -20);
        setSpan([carGr], 1.20, 2.12);

        // Clean glossy "Creating... ✦" button — ZERO ripple rings! (local 2.18 -> 3.30 = global 5.03 -> 6.15!)
        var cMat = makeRect(s2, "Create_Mat", W/2, H/2, 600, 162, 81, C_WHITE, null, 0);
        var cAur = s2.layers.add(bgAurora);
        setSpan([cMat, cAur], 2.18, 3.30);
        cAur.setTrackMatte(cMat, TrackMatteType.ALPHA);
        var cmSc = cMat.property("ADBE Transform Group").property("ADBE Scale");
        cmSc.setValueAtTime(2.18, [30, 78, 100]); cmSc.setValueAtTime(2.48, [104, 104, 100]); cmSc.setValueAtTime(2.68, [100, 100, 100]);
        easeAll(cmSc, 84, 84);

        var cGlow = makeRect(s2, "Create_Glow", W/2, H/2, 576, 144, 72, C_RED, null, 0);
        shadow(cGlow, C_RED, 115, 24, 80);
        setSpan([cGlow], 2.20, 3.30); fade(cGlow, 2.20, 0, 2.45, 45);

        var cTx = makeText(s2, "Create_Tx", "Creating...", W/2 - 30, H/2 + 22, 68, C_WHITE, F_BOLD, -22, 0, ParagraphJustification.CENTER_JUSTIFY);
        setSpan([cTx], 2.24, 3.30); fade(cTx, 2.24, 0, 2.46, 100);

        var spk = makeSparkle(s2, "Create_Sparkle", W/2 + 188, H/2 - 20, 32, C_WHITE);
        setSpan([spk], 2.26, 3.30);
        spk.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "time * 120;";
        spk.property("ADBE Transform Group").property("ADBE Scale").expression = "var s = 88 + Math.sin(time * 11) * 16; [s, s];";
        fade(spk, 2.26, 0, 2.46, 100);

        // 3-Chevron vermilion wipe at entry (local 0.0 -> 0.44s)
        var chCols = [C_CORAL, C_ORANGE, C_RED];
        for (var ch=0; ch<3; ch++) {
            var cv = makePoly(s2, "Chev_"+ch, -620, H/2, [[-520,-680],[520,0],[-520,680]], chCols[ch], null, 0);
            cv.motionBlur = true;
            move(cv, ch*0.055, [-620, H/2], ch*0.055 + 0.34, [W+660, H/2], 78, 78);
            setSpan([cv], 0, 0.52);
        }

        var lS2 = m.layers.add(s2); lS2.startTime = 2.85; lS2.inPoint = 2.85; lS2.outPoint = 5.95;

        // ---------------------------------------------------------------------
        // SCENE 3 (5.85s -> 8.28s): "Let's choose a style|" -> 4 Modern Themes Modal!
        // Local time = global - 5.85! "style" types 5.96..6.32 => local 0.11..0.47!
        // ---------------------------------------------------------------------
        var s3 = proj.items.addComp("SC_03_CHOOSE_STYLE", W, H, 1, 2.55, FPS);
        s3.parentFolder = fActs; s3.motionBlur = true; s3.shutterAngle = 180;
        s3.layers.add(bgLight);

        var stPre = makeText(s3, "St_Pre", "Let's choose a", 894, H/2 + 22, 66, C_BODY, F_LIGHT, -18, 0, ParagraphJustification.RIGHT_JUSTIFY);
        var stW = makeText(s3, "St_Word", "style", 922, H/2 + 22, 68, C_RED, F_BOLD, -22, 0, ParagraphJustification.LEFT_JUSTIFY);
        applyCharType(stW, "style", 0.11, 0.47);
        var stCar = makeRect(s3, "St_Car", 1080, H/2 + 2, 6, 82, 3, C_RED, null, 0);
        attachCaretToText(stCar, stW, 10, -20);
        setSpan([stPre, stW, stCar], 0.0, 0.62);
        fade(stPre, 0.0, 0, 0.12, 100); fade(stPre, 0.48, 100, 0.60, 0);
        fade(stW, 0.48, 100, 0.60, 0); fade(stCar, 0.48, 100, 0.60, 0);

        // 4-Theme Modal (local 0.56 -> 2.55s = global 6.41 -> 8.40s)
        var modBg = makeRect(s3, "Mod_BG", W/2, H/2 + 12, 1480, 900, 28, C_WHITE, C_LINE, 1.8);
        shadow(modBg, "#0F172A", 38, 28, 64);
        var modH = makeText(s3, "Mod_H", "Select a style for your website", 274, 158, 30, C_INK, F_BOLD, -12, 0, ParagraphJustification.LEFT_JUSTIFY);
        var modS = makeText(s3, "Mod_S", "3 modern Framer themes  +  1 custom flagship build", 1646, 158, 17, C_MUTED, F_REG, 10, 0, ParagraphJustification.RIGHT_JUSTIFY);
        setSpan([modBg, modH, modS], 0.56, 2.55);
        popScale(modBg, 0.56, 92, 101, 100, 0.28);

        var themes = [
            { it: imgThEdit, x: 616,  y: 386, t: "Editorial Minimal  ·  Framer",     pick: false },
            { it: imgThDark, x: 1304, y: 386, t: "Dark Glass SaaS  ·  Framer",       pick: false },
            { it: imgThBold, x: 616,  y: 778, t: "Bold Studio  ·  Framer",           pick: false },
            { it: imgGHome,  x: 1304, y: 778, t: "Groomup Commerce  ·  Custom Build",pick: true  }
        ];
        for (var th=0; th<themes.length; th++) {
            var to = themes[th], cw = 636, ch = 336;
            var tm = makeRect(s3, "ThM_"+th, to.x, to.y - 14, cw, ch, 16, C_WHITE, null, 0);
            var ti = s3.layers.add(to.it);
            var tsc = Math.max(cw / to.it.width, ch / to.it.height) * 100.0;
            ti.property("ADBE Transform Group").property("ADBE Scale").setValue([tsc, tsc, 100]);
            ti.property("ADBE Transform Group").property("ADBE Position").setValue([to.x, to.y - 14]);
            ti.setTrackMatte(tm, TrackMatteType.ALPHA);
            var tb = makeRect(s3, "ThB_"+th, to.x, to.y - 14, cw, ch, 16, null, C_LINE, 2.0);
            var tl = makeText(s3, "ThL_"+th, to.t, to.x - cw/2 + 8, to.y + ch/2 + 10, 17, to.pick?C_INK:C_MUTED, to.pick?F_BOLD:F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
            setSpan([tm, ti, tb, tl], 0.62 + th*0.04, 2.55);
            fade(ti, 0.62 + th*0.04, 0, 0.80 + th*0.04, 100);
            if (!to.pick) { fade(ti, 1.92, 100, 2.18, 20); fade(tb, 1.92, 100, 2.18, 20); fade(tl, 1.92, 100, 2.18, 20); }
        }
        // Highlight Groomup @ global 7.55s = local 1.70s!
        var pRing = makeRect(s3, "Pick_Ring", 1304, 764, 646, 346, 18, null, C_RED, 5.0);
        shadow(pRing, C_RED, 95, 0, 26);
        var cBG = makeCircle(s3, "Chk_BG", 1588, 632, 22, C_RED, C_WHITE, 3.0);
        var cV = makePoly(s3, "Chk_V", 1588, 632, [[-9,1],[-3,8],[10,-6],[7,-9],[-3,2],[-6,-2]], C_WHITE, null, 0);
        setSpan([pRing, cBG, cV], 1.68, 2.55);
        popScale(cBG, 1.68, 40, 114, 100, 0.22); popScale(cV, 1.68, 40, 114, 100, 0.22);

        var curS = makeCursor(s3, "Cur_Style", 820, 440);
        setSpan([curS], 0.90, 2.10);
        var cSp = curS.property("ADBE Transform Group").property("ADBE Position");
        cSp.setValueAtTime(0.92, [820, 440]);
        cSp.setValueAtTime(1.26, [1260, 420]);
        cSp.setValueAtTime(1.64, [1320, 770]);
        easeAll(cSp, 78, 78);
        clickBounce(curS, 1.70);
        fade(curS, 0.90, 0, 1.02, 100); fade(curS, 1.92, 100, 2.08, 0);

        var lS3 = m.layers.add(s3); lS3.startTime = 5.85; lS3.inPoint = 5.85; lS3.outPoint = 8.28;
        fade(lS3, 5.85, 0, 5.96, 100);

        // ---------------------------------------------------------------------
        // SCENE 4 (8.18s -> 10.68s): Real-Time Browser Search -> ZOOM & PAN -> Click Live Link!
        // Local time = global - 8.18! Typing "groomup-app.vercel.app" 8.32..9.16 => local 0.14..0.98!
        // ---------------------------------------------------------------------
        var s4 = proj.items.addComp("SC_04_SEARCH_ZOOM", W, H, 1, 2.65, FPS);
        s4.parentFolder = fActs; s4.motionBlur = true; s4.shutterAngle = 180;
        s4.layers.add(bgLight);

        var bsr = proj.items.addComp("PRE_SEARCH_20S", 1680, 920, 1, 2.65, FPS);
        bsr.parentFolder = fPre;
        makeRect(bsr, "S_Shell", 840, 460, 1680, 920, 22, C_WHITE, C_LINE, 2.0);
        makeRect(bsr, "S_Chrome", 840, 34, 1680, 68, 0, "#F3F4F6", null, 0);
        makeCircle(bsr, "SD1", 32, 34, 7, "#FF5F57", null, 0);
        makeCircle(bsr, "SD2", 56, 34, 7, "#FEBC2E", null, 0);
        makeCircle(bsr, "SD3", 80, 34, 7, "#28C840", null, 0);
        makeRect(bsr, "S_Bar", 840, 34, 860, 44, 22, C_WHITE, "#D1D5DB", 1.5);
        var sUrl = makeText(bsr, "S_URL", "groomup-app.vercel.app", 448, 41, 18, C_INK, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        applyCharType(sUrl, "groomup-app.vercel.app", 0.14, 0.98);

        // Search hero (local 0.0 -> 1.12s)
        var gT = makeText(bsr, "S_Brand", "Search live web", 840, 272, 54, C_INK, F_BOLD, -18, 0, ParagraphJustification.CENTER_JUSTIFY);
        var gBox = makeRect(bsr, "S_BigBox", 840, 362, 920, 82, 41, C_WHITE, C_LINE, 2.0);
        shadow(gBox, "#0F172A", 28, 12, 32);
        var gQ = makeText(bsr, "S_BigQ", "groomup-app.vercel.app", 424, 372, 28, C_INK, F_SEMI, -6, 0, ParagraphJustification.LEFT_JUSTIFY);
        applyCharType(gQ, "groomup-app.vercel.app", 0.14, 0.98);
        var gCar = makeRect(bsr, "S_Car", 426, 362, 3.5, 38, 1.5, C_RED, null, 0);
        attachCaretToText(gCar, gQ, 6, -9);
        var gBtn = makeRect(bsr, "S_Go", 1218, 362, 124, 54, 27, C_RED, null, 0);
        var gBT = makeText(bsr, "S_GoT", "Search", 1218, 369, 18, C_WHITE, F_BOLD, 10, 0, ParagraphJustification.CENTER_JUSTIFY);
        setSpan([gT, gBox, gQ, gCar, gBtn, gBT], 0.0, 1.15);

        // Search Results (local 1.12 -> 2.65s = global 9.30 -> 10.83s!)
        var rBar = makeRect(bsr, "R_Bar", 840, 128, 1680, 120, 0, C_WHITE, C_LINE, 1.0);
        var rPil = makeRect(bsr, "R_Pil", 540, 128, 720, 56, 28, "#F8FAFC", C_LINE, 1.5);
        var rQ   = makeText(bsr, "R_Q", "groomup-app.vercel.app", 224, 136, 21, C_INK, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var rMet = makeText(bsr, "R_Met", "About 1 live result  (0.18 seconds)  ·  Verified Production App", 180, 232, 15, C_MUTED, F_REG, 10, 0, ParagraphJustification.LEFT_JUSTIFY);
        var rHi  = makeRect(bsr, "R1_Hi", 600, 356, 940, 178, 18, C_BLUSH, C_RED, 2.5);
        var rFav = addFaviconK(bsr, "RFav", 206, 304, 34, false);
        var rU1  = makeText(bsr, "R1_U", "https://groomup-app.vercel.app  ·  Live Deployment", 238, 310, 17, C_GREEN, F_SEMI, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var rT1  = makeText(bsr, "R1_T", "Groomup | Online Fashion, Grooming & Personal Care", 180, 366, 34, C_LINK_BL, F_BOLD, -8, 0, ParagraphJustification.LEFT_JUSTIFY);
        var rD1  = makeText(bsr, "R1_D", "Full-stack men's grooming & fashion storefront — React, Spring Boot, MySQL,\nJWT auth & Razorpay checkout. Responsive catalog, collections & PDP.", 180, 404, 18, C_BODY, F_REG, 0, 26, ParagraphJustification.LEFT_JUSTIFY);
        var rU2  = makeText(bsr, "R2_U", "https://github.com/Kishore-s-19/GroomupApp", 180, 540, 16, C_MUTED, F_REG, 0, 0, ParagraphJustification.LEFT_JUSTIFY);
        var rT2  = makeText(bsr, "R2_T", "GitHub — Kishore-s-19 / GroomupApp Repository", 180, 582, 26, "#4B5563", F_SEMI, -6, 0, ParagraphJustification.LEFT_JUSTIFY);
        setSpan([rBar, rPil, rQ, rMet, rHi, rFav.ctrl, rFav.sq, rFav.k, rU1, rT1, rD1, rU2, rT2], 1.12, 2.65);
        fade(rHi, 1.48, 0, 1.72, 100);

        // Cursor clicks Search @ local 1.08 (= global 9.26s) -> glides onto Result #1 & clicks @ local 2.17 (= global 10.35s)!
        var curB = makeCursor(bsr, "Cur_Srch", 1218, 490);
        var cbp = curB.property("ADBE Transform Group").property("ADBE Position");
        cbp.setValueAtTime(0.76, [1260, 500]); cbp.setValueAtTime(1.04, [1218, 368]);
        cbp.setValueAtTime(1.22, [1218, 368]); cbp.setValueAtTime(1.88, [590, 362]);
        easeAll(cbp, 80, 80);
        clickBounce(curB, 1.08);
        var cbs2 = curB.property("ADBE Transform Group").property("ADBE Scale");
        cbs2.setValueAtTime(2.12, [100,100,100]); cbs2.setValueAtTime(2.17, [80,80,100]); cbs2.setValueAtTime(2.26, [100,100,100]);

        var bL = s4.layers.add(bsr); shadow(bL, "#0F172A", 40, 24, 58);
        var ba = bL.property("ADBE Transform Group").property("ADBE Anchor Point");
        var bp = bL.property("ADBE Transform Group").property("ADBE Position");
        var bs = bL.property("ADBE Transform Group").property("ADBE Scale");
        ba.setValueAtTime(0.0, [840, 460]); bp.setValueAtTime(0.0, [W/2, H/2]); bs.setValueAtTime(0.0, [100,100,100]);
        ba.setValueAtTime(1.25, [840, 460]); bp.setValueAtTime(1.25, [W/2, H/2]); bs.setValueAtTime(1.25, [100,100,100]);
        // Smooth cinematic ZOOM-IN + PAN right onto live link!
        ba.setValueAtTime(2.10, [560, 355]); bp.setValueAtTime(2.10, [W/2, H/2]); bs.setValueAtTime(2.10, [198,198,100]);
        ba.setValueAtTime(2.50, [560, 355]); bp.setValueAtTime(2.50, [W/2, H/2]); bs.setValueAtTime(2.50, [222,222,100]);
        easeAll(ba, 82, 82); easeAll(bp, 82, 82); easeAll(bs, 82, 82);

        var lS4 = m.layers.add(s4); lS4.startTime = 8.18; lS4.inPoint = 8.18; lS4.outPoint = 10.68;
        fade(lS4, 8.18, 0, 8.32, 100);

        // ---------------------------------------------------------------------
        // SCENE 5 (10.55s -> 17.85s): 4 LIVE PROJECTS — ZERO 01/02/03/04 STENCILS!
        // Smooth SaaS card transitions: Scale-Open -> Horizontal Whip -> Vertical Push -> Diagonal Scale-Swap!
        // ---------------------------------------------------------------------
        // 5A: GROOMUP LIVE (10.55 -> 12.75s)
        var p1 = proj.items.addComp("SC_05A_GROOMUP", W, H, 1, 2.30, FPS);
        p1.parentFolder = fActs; p1.motionBlur = true; p1.layers.add(bgLight);
        makeText(p1, "GT1", "GROOMUP  ·  E-COMMERCE PLATFORM", 120, 106, 15, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        makeText(p1, "GT2", "GroomupApp", 120, 172, 62, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        var gc = [{l:"React",x:1180,w:112},{l:"Spring Boot",x:1322,w:148},{l:"MySQL",x:1484,w:118},{l:"Razorpay",x:1646,w:132}];
        for (var i=0;i<gc.length;i++){var co=makeChip(p1,"GC"+i,gc[i].x,146,gc[i].w,44,gc[i].l,C_WHITE,C_INK,C_LINE,15.5); popScale(co.ctrl,0.10+i*0.05,72,104,100,0.28);}
        var gBr = buildBrowser("PR_BR_G", 1180, 710, "groomup-app.vercel.app", [{item:imgGHome,inT:0,outT:1.2,scrollY:[8,-18]},{item:imgGColl,inT:1.05,outT:2.3,scrollY:[10,-16]}], 2.3);
        var gBL = p1.layers.add(gBr); shadow(gBL, "#0F172A", 42, 24, 54); move(gBL, 0.0, [720, 620], 0.42, [720, 568], 84, 84);
        var gPh = buildPhone("PR_PH_G", 296, 610, imgGMob, 2.3);
        var gPL = p1.layers.add(gPh); shadow(gPL, "#0F172A", 52, 26, 56); move(gPL, 0.14, [1520, 680], 0.56, [1490, 562], 84, 84);
        makeText(p1, "GQ", "\"Very professional and more than satisfied.\"  — Harisanthosh, CEO, Groomup", 120, 990, 19, C_BODY, F_SEMI, -4, 0, ParagraphJustification.LEFT_JUSTIFY);

        var lP1 = m.layers.add(p1); lP1.startTime = 10.55; lP1.inPoint = 10.55; lP1.outPoint = 12.82;
        popScale(lP1, 10.55, 88, 100, 100, 0.34);
        fade(lP1, 10.55, 0, 10.74, 100);
        // Exit left whip!
        move(lP1, 12.48, [W/2, H/2], 12.80, [-W/2, H/2], 84, 84);
        var bP1 = addDirectionalBlur(lP1, 90);
        bP1.property("ADBE Motion Blur-0002").setValueAtTime(12.48, 0);
        bP1.property("ADBE Motion Blur-0002").setValueAtTime(12.64, 34);
        bP1.property("ADBE Motion Blur-0002").setValueAtTime(12.80, 0);

        // 5B: MENUAR (12.48 -> 14.52s) — Horizontal Whip-Slide In!
        var p2 = proj.items.addComp("SC_05B_MENUAR", W, H, 1, 2.15, FPS);
        p2.parentFolder = fActs; p2.motionBlur = true; p2.layers.add(bgLight);
        makeText(p2, "MT1", "MENUAR  ·  AUGMENTED REALITY MENU", 120, 106, 15, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        makeText(p2, "MT2", "MenuAR", 120, 172, 62, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        makeChip(p2, "MC1", 1450, 146, 200, 44, "QR · 3D · WebAR", C_BLUSH, C_RED, C_RED, 15.5);
        makeChip(p2, "MC2", 1672, 146, 204, 44, "Zero App Install", C_WHITE, C_INK, C_LINE, 15.5);
        var mBr = buildBrowser("PR_BR_M", 1040, 620, "menu-ar-tau.vercel.app/restaurant", [{item:imgMDesk,inT:0,outT:2.15,scrollY:[8,-14]}], 2.15);
        var mBL = p2.layers.add(mBr); shadow(mBL, "#0F172A", 36, 20, 48); move(mBL, 0, [1260, 566], 2.15, [1230, 566], 40, 40);
        var mPh = buildPhone("PR_PH_M", 330, 680, imgMMob, 2.15);
        var mPL = p2.layers.add(mPh); shadow(mPL, "#0F172A", 54, 26, 56); move(mPL, 0.08, [340, 680], 0.44, [360, 566], 84, 84);
        makeText(p2, "MF", "Bridging physical dining & interactive digital software.", 120, 990, 19, C_BODY, F_SEMI, -4, 0, ParagraphJustification.LEFT_JUSTIFY);

        var lP2 = m.layers.add(p2); lP2.startTime = 12.48; lP2.inPoint = 12.48; lP2.outPoint = 14.52;
        move(lP2, 12.48, [W*1.5, H/2], 12.82, [W/2, H/2], 84, 84);
        move(lP2, 14.18, [W/2, H/2], 14.50, [W/2, -H/2], 84, 84);

        // 5C: HERSHEY'S MILKSHAKE (14.18 -> 16.22s) — Vertical Editorial Push In!
        var p3 = proj.items.addComp("SC_05C_HERSHEY", W, H, 1, 2.15, FPS);
        p3.parentFolder = fActs; p3.motionBlur = true; p3.layers.add(bgLight);
        makeText(p3, "HT1", "HERSHEY'S  ·  INTERACTIVE PRODUCT SHOWCASE", 120, 106, 15, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        makeText(p3, "HT2", "Hershey's Milkshake", 120, 172, 62, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        var hBr = buildBrowser("PR_BR_H", 1420, 720, "product-site-hershey.vercel.app", [{item:imgHSpl,inT:0,outT:1.15,scrollY:[0,-10]},{item:imgHPdp,inT:0.95,outT:2.15,scrollY:[6,-12]}], 2.15);
        var hBL = p3.layers.add(hBr); shadow(hBL, "#2D160B", 46, 26, 58); hBL.property("ADBE Transform Group").property("ADBE Position").setValue([W/2, 570]);
        var hs = [{l:"0% DAIRY",x:440,w:168,bg:C_WHITE,c:C_INK},{l:"12g PROTEIN",x:656,w:200,bg:C_RED,c:C_WHITE},{l:"100% COCOA",x:900,w:198,bg:C_WHITE,c:C_INK},{l:"COLD-CRAFTED",x:1154,w:216,bg:C_DARK_UI,c:C_WHITE}];
        for (var j=0;j<hs.length;j++){var hc=makeChip(p3,"HC"+j,hs[j].x,956,hs[j].w,50,hs[j].l,hs[j].bg,hs[j].c,hs[j].bg===C_WHITE?C_LINE:null,16); popScale(hc.ctrl,0.16+j*0.06,65,105,100,0.28);}

        var lP3 = m.layers.add(p3); lP3.startTime = 14.18; lP3.inPoint = 14.18; lP3.outPoint = 16.22;
        move(lP3, 14.18, [W/2, H*1.5], 14.52, [W/2, H/2], 84, 84);
        var sP3 = lP3.property("ADBE Transform Group").property("ADBE Scale");
        sP3.setValueAtTime(15.88, [100,100,100]); sP3.setValueAtTime(16.20, [88,88,100]); easeAll(sP3, 82, 82);
        fade(lP3, 15.92, 100, 16.20, 0);

        // 5D: JOURNEY CAR RENTALS (15.88 -> 17.88s) — Smooth Scale-In Reveal!
        var p4 = proj.items.addComp("SC_05D_JOURNEY", W, H, 1, 2.08, FPS);
        p4.parentFolder = fActs; p4.motionBlur = true; p4.layers.add(bgLight);
        makeText(p4, "JT1", "JOURNEY CAR RENTALS  ·  BOOKING PLATFORM", 120, 106, 15, C_RED, F_SEMI, 200, 0, ParagraphJustification.LEFT_JUSTIFY);
        makeText(p4, "JT2", "Journey Car Rentals", 120, 172, 62, C_INK, F_BOLD, -24, 0, ParagraphJustification.LEFT_JUSTIFY);
        makeChip(p4, "JC1", 1368, 146, 290, 44, "Coimbatore → Ooty · 86 km", C_BLUSH, C_RED, C_RED, 15);
        makeChip(p4, "JC2", 1674, 146, 250, 44, "TN · KL · KA · AP · PY", C_WHITE, C_INK, C_LINE, 15);
        var jBr = buildBrowser("PR_BR_J", 1180, 710, "journeycarrentals.in", [{item:imgJHome,inT:0,outT:1.15,scrollY:[8,-18]},{item:imgJFleet,inT:0.95,outT:2.08,scrollY:[10,-14]}], 2.08);
        var jBL = p4.layers.add(jBr); shadow(jBL, "#0F172A", 42, 24, 54); move(jBL, 0, [720, 568], 2.08, [720, 558], 40, 40);
        var jPh = buildPhone("PR_PH_J", 296, 610, imgJMob, 2.08);
        var jPL = p4.layers.add(jPh); shadow(jPL, "#0F172A", 52, 26, 56); move(jPL, 0.08, [1520, 680], 0.44, [1490, 562], 84, 84);
        makeText(p4, "JQ", "\"Top-notch architecture & automation.\"  — Babu, Founder, Journey Car Rentals", 120, 990, 19, C_BODY, F_SEMI, -4, 0, ParagraphJustification.LEFT_JUSTIFY);

        var lP4 = m.layers.add(p4); lP4.startTime = 15.88; lP4.inPoint = 15.88; lP4.outPoint = 17.92;
        popScale(lP4, 15.88, 110, 100, 100, 0.34);
        fade(lP4, 15.88, 0, 16.12, 100);
        fade(lP4, 17.64, 100, 17.90, 0);

        // ---------------------------------------------------------------------
        // SCENE 6 (17.62s -> 20.00s): CLEAN ICONIC FAVICON OUTRO
        // ---------------------------------------------------------------------
        var pOut = proj.items.addComp("SC_06_OUTRO", W, H, 1, 2.45, FPS);
        pOut.parentFolder = fActs; pOut.layers.add(bgLight);
        var eGl = pOut.layers.add(bgPastel); fade(eGl, 0.0, 0, 0.40, 58);

        var eFav = addFaviconK(pOut, "EndFav", W/2, 356, 122, true);
        popScale(eFav.ctrl, 0.05, 62, 108, 100, 0.42);
        fade(eFav.sq, 0.05, 0, 0.28, 100); fade(eFav.k, 0.05, 0, 0.28, 100);

        var eN = makeText(pOut, "End_Name", "Kishore S", W/2, 520, 88, C_INK, F_BOLD, -28, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eR = makeText(pOut, "End_Role", "AI Software Developer  ·  UI/UX Designer  ·  Full-Stack", W/2, 586, 26, C_RED, F_SEMI, 20, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eL = makeRect(pOut, "End_Rule", W/2, 636, 120, 3, 1.5, C_LINE, null, 0);
        var eM = makeText(pOut, "End_Mail", "kishores93425@gmail.com   ·   github.com/Kishore-s-19", W/2, 694, 24, C_BODY, F_SEMI, 10, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eU = makeText(pOut, "End_URL", "business-portfolio-gilt.vercel.app", W/2, 742, 20, C_MUTED, F_MONO, 40, 0, ParagraphJustification.CENTER_JUSTIFY);
        var eT = makeText(pOut, "End_Trust", "TRUSTED BY GROOMUP  ·  JOURNEY CAR RENTALS  ·  MENMAVERICKS", W/2, 962, 14.5, C_MUTED, F_SEMI, 200, 0, ParagraphJustification.CENTER_JUSTIFY);
        var endArr = [eN, eR, eL, eM, eU, eT];
        for (var ei=0; ei<endArr.length; ei++) {
            var et = 0.14 + ei*0.06;
            fade(endArr[ei], et, 0, et + 0.28, 100);
            if (ei < 2) {
                var rp = endArr[ei].property("ADBE Transform Group").property("ADBE Position").value;
                move(endArr[ei], et, [rp[0], rp[1] + 20], et + 0.34, rp, 84, 84);
            }
        }

        var lOut = m.layers.add(pOut); lOut.startTime = 17.62; lOut.inPoint = 17.62; lOut.outPoint = 20.00;
        fade(lOut, 17.62, 0, 17.88, 100);

        // Stereo Frame-Accurate 20s Soundtrack
        var aud = m.layers.add(wavAudio);
        aud.name = "AUDIO_20s_Synced_Stereo_48kHz";
        aud.audioEnabled = true;

        var pol = m.layers.addSolid([0, 0, 0], "Polish_MicroContrast", W, H, 1);
        pol.adjustmentLayer = true;
        try { pol.property("ADBE Effect Parade").addProperty("ADBE Brightness & Contrast 2").property("ADBE Brightness & Contrast 2-0002").setValue(5); } catch (e) {}

        m.workAreaStart = 0; m.workAreaDuration = TOTAL_DUR;
        var rq = proj.renderQueue.items.add(m);
        var om = rq.outputModule(1);
        try { om.applyTemplate("H.264 - Match Render Settings - 15 Mbps"); } catch (e) { om.applyTemplate("High Quality"); }
        om.file = new File(OUT_MP4);

        try { m.openInViewer(); } catch (e) {}
        proj.save(new File(SAVE_AEP));
        app.endUndoGroup();
    } catch (err) {
        try {
            var ec = app.project.items.addComp("ERR_L" + err.line, 320, 180, 1, 1, 30);
            ec.comment = err.toString();
            var em = err.message.replace(/[^a-zA-Z0-9_]/g, "_").substring(0, 42);
            app.project.save(new File(AE_DIR + "/previews/V4_ERR_L" + err.line + "_" + em + ".aep"));
        } catch (e2) {}
    }
})();
