/**
 * ============================================================================
 * pdf-generator.js
 * เติมข้อมูลคำขอทดสอบลงบนไฟล์ PDF ต้นฉบับจริงครบทั้ง 8 แบบฟอร์ม (A4: 595 x 842 pt)
 * ============================================================================
 */

// ปรับเป็น true เมื่อต้องการตีตารางพิกัด (X, Y) สีแดง-ฟ้า เพื่อวัดตำแหน่งแต่ละฟอร์ม
const DEBUG_GRID = false;

// ฟอนต์ TH SarabunPSK ที่วางไว้ในโฟลเดอร์ fonts/
const THAI_FONT_URL = 'fonts/THSarabun.ttf';

// ค่าพิกัดพื้นฐานของฟอร์ม 01 (อ้างอิงจากค่าที่คุณวัดไว้แล้วใน BET)
const BASE_01 = {
    jobCode: { x: 420, y: 720 },
    date: { x: 420, y: 705 },
    rate1: { x: 422, y: 692 },
    rate2: { x: 459, y: 692 },
    rate3: { x: 495, y: 692 },
    rate4: { x: 532, y: 692 },
    rateRegular: { x: 416, y: 677 },
    rateUrgent: { x: 492, y: 677 },
    fullName: { x: 90, y: 638 },
    email: { x: 385, y: 638 },
    phone: { x: 90, y: 619 },
    ccEmail: { x: 400, y: 619 },
    advisor: { x: 100, y: 600 },
    statusUndergrad: { x: 93, y: 585 },
    statusMaster: { x: 182, y: 585 },
    statusLecturer: { x: 269, y: 585 },
    researchGrant: { x: 395, y: 582 },
    receiptName: { x: 120, y: 548 },
    receiptTaxId: { x: 120, y: 528 },
    receiptAddress: { x: 120, y: 508 },
    reportSame: { x: 135, y: 492 },
    reportName: { x: 120, y: 472 },
    reportAddress: { x: 120, y: 453 },
    shippingSame: { x: 135, y: 433 },
    shippingName: { x: 120, y: 413 },
    shippingAddress: { x: 120, y: 394 },
    reportLanguage: { x: 255, y: 375 },
    formatCertified: { x: 432, y: 375 },
    formatUncertified: { x: 482, y: 375 },
    docSelf: { x: 195, y: 356 },
    docPost: { x: 275, y: 356 },
    // พิกัดหน้าที่ 2
    p2JobCode: { x: 420, y: 720 },
    p2Date: { x: 420, y: 705 },
    p2Rate1: { x: 422, y: 692 },
    p2Rate2: { x: 459, y: 692 },
    p2Rate3: { x: 495, y: 692 },
    p2Rate4: { x: 532, y: 692 },
    p2RateRegular: { x: 416, y: 677 },
    p2RateUrgent: { x: 492, y: 677 },
    p2TableStart: { x: 52, y: 588 },
    p2RowHeight: 20.5,
    signNameP2: { x: 145, y: 78 },
    signDateP2: { x: 150, y: 60 }
};

// ค่าพิกัดพื้นฐานของฟอร์ม 02 (บุคคลภายนอก — ไม่มีช่องอาจารย์ที่ปรึกษา/สถานะ/ทุนวิจัย)
const BASE_02 = {
    jobCode: { x: 420, y: 720 },
    date: { x: 420, y: 705 },
    rate1: { x: 422, y: 692 },
    rate2: { x: 459, y: 692 },
    rate3: { x: 495, y: 692 },
    rate4: { x: 532, y: 692 },
    rateRegular: { x: 416, y: 677 },
    rateUrgent: { x: 492, y: 677 },
    fullName: { x: 90, y: 638 },
    email: { x: 385, y: 638 },
    phone: { x: 90, y: 619 },
    ccEmail: { x: 400, y: 619 },
    organization: { x: 95, y: 600 },
    receiptName: { x: 120, y: 565 },
    receiptTaxId: { x: 120, y: 546 },
    receiptAddress: { x: 120, y: 527 },
    reportSame: { x: 135, y: 510 },
    reportName: { x: 120, y: 491 },
    reportAddress: { x: 120, y: 472 },
    shippingSame: { x: 135, y: 453 },
    shippingName: { x: 120, y: 434 },
    shippingAddress: { x: 120, y: 415 },
    reportLanguage: { x: 255, y: 396 },
    formatCertified: { x: 432, y: 396 },
    formatUncertified: { x: 482, y: 396 },
    docSelf: { x: 195, y: 377 },
    docPost: { x: 275, y: 377 },
    // พิกัดหน้าที่ 2
    p2JobCode: { x: 420, y: 720 },
    p2Date: { x: 420, y: 705 },
    p2Rate1: { x: 422, y: 692 },
    p2Rate2: { x: 459, y: 692 },
    p2Rate3: { x: 495, y: 692 },
    p2Rate4: { x: 532, y: 692 },
    p2RateRegular: { x: 416, y: 677 },
    p2RateUrgent: { x: 492, y: 677 },
    p2TableStart: { x: 52, y: 588 },
    p2RowHeight: 20.5,
    signNameP2: { x: 145, y: 78 },
    signDateP2: { x: 150, y: 60 }
};

// ============================================================================
// แยกพิกัดเฉพาะตัวของทั้ง 8 แบบฟอร์ม (ปรับแก้ตัวเลขแต่ละฟอร์มได้อิสระ)
// ============================================================================
const PDF_LAYOUTS = {
    // 1. ฟอร์ม BET (ไม่มีตารางตัวอย่างหน้า 1)
    '01-BET': {
        ...BASE_01,
        betSurface: { x: 45, y: 318 },
        betPore: { x: 45, y: 303 },
        betCo2: { x: 45, y: 288 },
        condition: { x: 145, y: 268 },
        sampleCount: { x: 155, y: 225 },
        storageRoom: { x: 392, y: 225 },
        storageCool: { x: 452, y: 225 },
        storageDesic: { x: 492, y: 225 },
        dispReturn: { x: 155, y: 207 },
        dispNoReturn: { x: 200, y: 207 },
        hazFlammable: { x: 392, y: 207 },
        otherDetail: { x: 155, y: 185 },
        hazOdor: { x: 442, y: 207 },
        hazOther: { x: 482, y: 207 },
        signNameP1: { x: 145, y: 95 },
        signDateP1: { x: 150, y: 77 }
    },
    '02-BET': {
        ...BASE_02,
        betSurface: { x: 45, y: 338 },
        betPore: { x: 45, y: 323 },
        betCo2: { x: 45, y: 308 },
        condition: { x: 145, y: 288 },
        sampleCount: { x: 155, y: 245 },
        storageRoom: { x: 392, y: 245 },
        storageCool: { x: 452, y: 245 },
        storageDesic: { x: 492, y: 245 },
        dispReturn: { x: 155, y: 227 },
        dispNoReturn: { x: 200, y: 227 },
        hazFlammable: { x: 392, y: 227 },
        otherDetail: { x: 155, y: 205 },
        hazOdor: { x: 442, y: 227 },
        hazOther: { x: 482, y: 227 },
        signNameP1: { x: 145, y: 95 },
        signDateP1: { x: 150, y: 77 }
    },

    // 2. ฟอร์ม CHNS (มีตารางตัวอย่าง 4 แถวล่างหน้า 1)
    '01-CHNS': {
        ...BASE_01,
        chnsCHN: { x: 162, y: 318 },
        chnsCHNS: { x: 205, y: 318 },
        chnsS: { x: 252, y: 318 },
        chnsProtein: { x: 282, y: 318 },
        sampleCount: { x: 155, y: 282 },
        storageRoom: { x: 392, y: 282 },
        storageCool: { x: 452, y: 282 },
        storageDesic: { x: 492, y: 282 },
        dispReturn: { x: 155, y: 265 },
        dispNoReturn: { x: 200, y: 265 },
        hazFlammable: { x: 392, y: 265 },
        otherDetail: { x: 155, y: 245 },
        hazOdor: { x: 442, y: 265 },
        hazOther: { x: 482, y: 265 },
        p1TableStart: { x: 52, y: 182 },
        p1RowHeight: 16.5,
        signNameP1: { x: 145, y: 82 },
        signDateP1: { x: 150, y: 65 }
    },
    '02-CHNS': {
        ...BASE_02,
        chnsCHN: { x: 162, y: 338 },
        chnsCHNS: { x: 205, y: 338 },
        chnsS: { x: 252, y: 338 },
        chnsProtein: { x: 282, y: 338 },
        sampleCount: { x: 155, y: 302 },
        storageRoom: { x: 392, y: 302 },
        storageCool: { x: 452, y: 302 },
        storageDesic: { x: 492, y: 302 },
        dispReturn: { x: 155, y: 285 },
        dispNoReturn: { x: 200, y: 285 },
        hazFlammable: { x: 392, y: 285 },
        otherDetail: { x: 155, y: 265 },
        hazOdor: { x: 442, y: 285 },
        hazOther: { x: 482, y: 285 },
        p1TableStart: { x: 52, y: 198 },
        p1RowHeight: 16.5,
        signNameP1: { x: 145, y: 82 },
        signDateP1: { x: 150, y: 65 }
    },

    // 3. ฟอร์ม FTIR (มีช่อง Wavelength + UATR + ตาราง 4 แถวล่างหน้า 1)
    '01-FTIR': {
        ...BASE_01,
        ftirWavelengthChk: { x: 45, y: 320 },
        ftirWavelengthText: { x: 185, y: 320 },
        ftirUatrUnid: { x: 45, y: 305 },
        ftirUatrId: { x: 205, y: 305 },
        sampleCount: { x: 155, y: 272 },
        storageRoom: { x: 392, y: 272 },
        storageCool: { x: 452, y: 272 },
        storageDesic: { x: 492, y: 272 },
        dispReturn: { x: 155, y: 255 },
        dispNoReturn: { x: 200, y: 255 },
        hazFlammable: { x: 392, y: 255 },
        otherDetail: { x: 155, y: 235 },
        hazOdor: { x: 442, y: 255 },
        hazOther: { x: 482, y: 255 },
        p1TableStart: { x: 52, y: 178 },
        p1RowHeight: 16.5,
        signNameP1: { x: 145, y: 82 },
        signDateP1: { x: 150, y: 65 }
    },
    '02-FTIR': {
        ...BASE_02,
        ftirWavelengthChk: { x: 45, y: 340 },
        ftirWavelengthText: { x: 185, y: 340 },
        ftirUatrUnid: { x: 45, y: 325 },
        ftirUatrId: { x: 205, y: 325 },
        sampleCount: { x: 155, y: 292 },
        storageRoom: { x: 392, y: 292 },
        storageCool: { x: 452, y: 292 },
        storageDesic: { x: 492, y: 292 },
        dispReturn: { x: 155, y: 275 },
        dispNoReturn: { x: 200, y: 275 },
        hazFlammable: { x: 392, y: 275 },
        otherDetail: { x: 155, y: 255 },
        hazOdor: { x: 442, y: 275 },
        hazOther: { x: 482, y: 275 },
        p1TableStart: { x: 52, y: 194 },
        p1RowHeight: 16.5,
        signNameP1: { x: 145, y: 82 },
        signDateP1: { x: 150, y: 65 }
    },

    // 4. ฟอร์ม TGA (มีช่องติ๊ก TGA/DSC/Proximate + Condition + ตาราง 4 แถวล่างหน้า 1)
    '01-TGA': {
        ...BASE_01,
        tgaDsc: { x: 45, y: 320 },
        tgaOnly: { x: 105, y: 320 },
        dscOnly: { x: 142, y: 320 },
        tgaProximate: { x: 178, y: 320 },
        condition: { x: 145, y: 302 },
        sampleCount: { x: 155, y: 270 },
        storageRoom: { x: 392, y: 270 },
        storageCool: { x: 452, y: 270 },
        storageDesic: { x: 492, y: 270 },
        dispReturn: { x: 155, y: 253 },
        dispNoReturn: { x: 200, y: 253 },
        hazFlammable: { x: 392, y: 253 },
        otherDetail: { x: 155, y: 233 },
        hazOdor: { x: 442, y: 253 },
        hazOther: { x: 482, y: 253 },
        p1TableStart: { x: 52, y: 176 },
        p1RowHeight: 16.5,
        signNameP1: { x: 145, y: 82 },
        signDateP1: { x: 150, y: 65 }
    },
    '02-TGA': {
        ...BASE_02,
        tgaDsc: { x: 45, y: 340 },
        tgaOnly: { x: 105, y: 340 },
        dscOnly: { x: 142, y: 340 },
        tgaProximate: { x: 178, y: 340 },
        condition: { x: 145, y: 322 },
        sampleCount: { x: 155, y: 290 },
        storageRoom: { x: 392, y: 290 },
        storageCool: { x: 452, y: 290 },
        storageDesic: { x: 492, y: 290 },
        dispReturn: { x: 155, y: 273 },
        dispNoReturn: { x: 200, y: 273 },
        hazFlammable: { x: 392, y: 273 },
        otherDetail: { x: 155, y: 253 },
        hazOdor: { x: 442, y: 273 },
        hazOther: { x: 482, y: 273 },
        p1TableStart: { x: 52, y: 192 },
        p1RowHeight: 16.5,
        signNameP1: { x: 145, y: 82 },
        signDateP1: { x: 150, y: 65 }
    }
};

let cachedThaiFontBytes = null;

async function generateOfficialPdf(rec) {
    try {
        const inst = String(rec.instrument || 'BET').toUpperCase();
        const rateInfo = (typeof determineRateAndForm === 'function')
            ? determineRateAndForm(rec.organization, rec.receipt?.taxId)
            : { rate: 4, formType: '02' };
        const formType = rateInfo.formType;
        const isInternal = formType === '01';
        const layoutKey = `${formType}-${inst}`;
        const pdfPath = `forms/form-${layoutKey}.pdf`;

        // 1. โหลดไฟล์ PDF ต้นฉบับ
        const pdfRes = await fetch(pdfPath);
        if (!pdfRes.ok) {
            throw new Error(`ไม่พบไฟล์ต้นฉบับ ${pdfPath} (กรุณาเช็กว่าวางไฟล์ไว้ในโฟลเดอร์ forms/ แล้ว)`);
        }
        const existingPdfBytes = await pdfRes.arrayBuffer();

        // 2. โหลดฟอนต์ภาษาไทย (เก็บแคชไว้ใช้ครั้งถัดไป)
        if (!cachedThaiFontBytes) {
            const fontRes = await fetch(THAI_FONT_URL);
            if (!fontRes.ok) {
                throw new Error(`ไม่พบไฟล์ฟอนต์ ${THAI_FONT_URL} (กรุณาวางไฟล์ THSarabun.ttf ในโฟลเดอร์ fonts/)`);
            }
            cachedThaiFontBytes = await fontRes.arrayBuffer();
        }

        // 3. เตรียมเอกสาร PDF และฝังฟอนต์ไทย
        const { PDFDocument, rgb } = PDFLib;
        const pdfDoc = await PDFDocument.load(existingPdfBytes);
        pdfDoc.registerFontkit(fontkit);
        const thaiFont = await pdfDoc.embedFont(cachedThaiFontBytes);

        const pages = pdfDoc.getPages();
        const page1 = pages[0];
        const page2 = pages[1];
        const L = PDF_LAYOUTS[layoutKey] || PDF_LAYOUTS[`${formType}-BET`];
        const black = rgb(0.05, 0.1, 0.2);

        const draw = (page, text, pos, size = 10) => {
            if (!page || !pos || !text) return;
            page.drawText(String(text), { x: pos.x, y: pos.y, size: size + 4, font: thaiFont, color: black });
        };

        const mark = (page, condition, pos) => {
            if (condition && page && pos) {
                page.drawText('/', { x: pos.x + 2, y: pos.y, size: 16, font: thaiFont, color: black });
            }
        };

        if (DEBUG_GRID) {
            pages.forEach(p => drawDebugGrid(p, thaiFont, rgb));
        }

        let dateOnly = String(rec.createdAt || '').split(' ')[0];
        if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(dateOnly)) {
            const parsed = new Date(rec.createdAt);
            if (!isNaN(parsed.getTime())) {
                const d = String(parsed.getDate()).padStart(2, '0');
                const m = String(parsed.getMonth() + 1).padStart(2, '0');
                const y = parsed.getFullYear();
                dateOnly = `${d}/${m}/${y}`;
            }
        }

        // 4. เติมข้อมูลส่วนหัวและผู้ขอรับบริการ (หน้า 1)
        draw(page1, rec.jobCode, L.jobCode, 10);
        draw(page1, dateOnly, L.date, 10);
        mark(page1, rateInfo.rate === 1, L.rate1);
        mark(page1, rateInfo.rate === 2, L.rate2);
        mark(page1, rateInfo.rate === 3, L.rate3);
        mark(page1, rateInfo.rate === 4, L.rate4);
        mark(page1, rec.serviceRateType === 'อัตราปกติ', L.rateRegular);
        mark(page1, rec.serviceRateType === 'อัตราเร่งด่วน', L.rateUrgent);
        draw(page1, rec.fullName, L.fullName, 10);
        draw(page1, rec.email, L.email, 9.5);
        draw(page1, rec.phone, L.phone, 10);
        draw(page1, rec.ccEmail, L.ccEmail, 9.5);

        if (isInternal) {
            draw(page1, rec.advisorInfo, L.advisor, 10);
            mark(page1, rec.status === 'นักศึกษาปริญญาตรี', L.statusUndergrad);
            mark(page1, rec.status === 'นักศึกษาปริญญาโท' || rec.status === 'นักศึกษาปริญญาเอก', L.statusMaster);
            mark(page1, rec.status === 'อาจารย์', L.statusLecturer);
            draw(page1, rec.researchGrant, L.researchGrant, 9.5);
        } else {
            draw(page1, rec.organization, L.organization, 10);
        }

        // ที่อยู่ใบเสร็จ / รายงานผล / จัดส่ง
        draw(page1, rec.receipt?.name, L.receiptName, 10);
        draw(page1, rec.receipt?.taxId, L.receiptTaxId, 10);
        draw(page1, rec.receipt?.address, L.receiptAddress, 9.5);

        const reportSame = rec.report?.name === rec.receipt?.name && rec.report?.address === rec.receipt?.address;
        const shippingSame = rec.shipping?.name === rec.receipt?.name && rec.shipping?.address === rec.receipt?.address;
        mark(page1, reportSame, L.reportSame);
        draw(page1, rec.report?.name, L.reportName, 10);
        draw(page1, rec.report?.address, L.reportAddress, 9.5);

        mark(page1, shippingSame, L.shippingSame);
        draw(page1, rec.shipping?.name, L.shippingName, 10);
        draw(page1, rec.shipping?.address, L.shippingAddress, 9.5);

        // ใบรายงานผล (ภาษา + รูปแบบ) และการรับเอกสาร
        const docDel = rec.docDelivery || [];
        const langText = rec.reportLanguage === 'ไทย'
            ? 'ภาษาไทย'
            : (rec.reportLanguage === 'อังกฤษ' ? 'ภาษาอังกฤษ' : (rec.reportLanguage || ''));
        draw(page1, langText, L.reportLanguage, 9.5);
        mark(page1, rec.reportFormat === 'รับรอง', L.formatCertified);
        mark(page1, rec.reportFormat === 'ไม่รับรอง', L.formatUncertified);
        mark(page1, docDel.includes('ด้วยตนเอง'), L.docSelf);
        mark(page1, docDel.includes('ทางไปรษณีย์'), L.docPost);

        // 5. เติมรายการทดสอบย่อยตามชนิดของเครื่องมือ
        const subItems = rec.subTestItems || [];
        if (inst === 'BET') {
            mark(page1, subItems.some(s => s.includes('วิเคราะห์พื้นผิวจำเพาะ')), L.betSurface);
            mark(page1, subItems.some(s => s.includes('ขนาดรูพรุน')), L.betPore);
            mark(page1, subItems.some(s => s.includes('คาร์บอนไดออกไซด์')), L.betCo2);
            draw(page1, rec.testCondition, L.condition, 9.5);
        } else if (inst === 'CHNS') {
            mark(page1, subItems.includes('%CHN'), L.chnsCHN);
            mark(page1, subItems.includes('%CHNS'), L.chnsCHNS);
            mark(page1, subItems.includes('%S'), L.chnsS);
            mark(page1, subItems.includes('%Protein'), L.chnsProtein);
        } else if (inst === 'FTIR') {
            const wlItem = subItems.find(s => s.includes('Wavelength') || s.includes('ความยาวคลื่น'));
            if (wlItem) {
                mark(page1, true, L.ftirWavelengthChk);
                const wlVal = wlItem.split(':')[1]?.trim() || '';
                draw(page1, wlVal, L.ftirWavelengthText, 9.5);
            }
            mark(page1, subItems.some(s => s.includes('ไม่ระบุชนิด')), L.ftirUatrUnid);
            mark(page1, subItems.some(s => s.includes('ระบุชนิด') && !s.includes('ไม่ระบุ')), L.ftirUatrId);
        } else if (inst === 'TGA') {
            mark(page1, subItems.includes('TGA/DSC'), L.tgaDsc);
            mark(page1, subItems.includes('TGA'), L.tgaOnly);
            mark(page1, subItems.includes('DSC'), L.dscOnly);
            mark(page1, subItems.some(s => s.includes('Proximate')), L.tgaProximate);
            draw(page1, rec.testCondition, L.condition, 9.5);
        }

        // 6. ข้อมูลตัวอย่าง, การเก็บ, การรับคืน, อันตราย
        const samples = rec.samples || [];
        draw(page1, `${rec.sampleCount} ตัวอย่าง`, L.sampleCount, 10);
        mark(page1, samples.some(s => s.storage === 'อุณหภูมิห้อง'), L.storageRoom);
        mark(page1, samples.some(s => s.storage === 'แช่เย็น'), L.storageCool);
        mark(page1, samples.some(s => s.storage === 'โถดูดความชื้น'), L.storageDesic);

        mark(page1, rec.sampleDisposition === 'รับคืน', L.dispReturn);
        mark(page1, rec.sampleDisposition === 'ไม่รับคืน', L.dispNoReturn);

        const haz = rec.hazardous || [];
        mark(page1, haz.some(h => h.includes('สารไวไฟ')), L.hazFlammable);
        mark(page1, haz.some(h => h.includes('มีกลิ่น')), L.hazOdor);
        const otherHazItem = haz.find(h => h.startsWith('อื่นๆ'));
        mark(page1, Boolean(otherHazItem), L.hazOther);
        const otherHazText = otherHazItem ? otherHazItem.replace(/^อื่นๆ\s*\(?|\)?$/g, '').trim() : '';

        // พิมพ์รายละเอียดความเป็นอันตราย "อื่นๆ" ต่อท้ายช่องติ๊กอื่นๆ (ถ้ามี) และพิมพ์ otherDetail ในช่องรายละเอียดอื่นๆ
        if (otherHazText && L.hazOther) {
            draw(page1, `(${otherHazText})`, { x: L.hazOther.x + 28, y: L.hazOther.y }, 9);
        }
        draw(page1, rec.otherDetail, L.otherDetail, 9.5);

        // ลงนามหน้า 1
        draw(page1, rec.fullName, L.signNameP1, 9.5);
        draw(page1, dateOnly, L.signDateP1, 9.5);

        // 7. เติมตารางรายชื่อตัวอย่าง (BET เริ่มหน้า 2, ส่วน CHNS/FTIR/TGA มี 4 แถวที่หน้า 1 + ต่อหน้า 2)
        const p1RowCount = inst === 'BET' ? 0 : 4;
        if (p1RowCount > 0 && L.p1TableStart) {
            const baseX1 = L.p1TableStart.x;
            samples.slice(0, p1RowCount).forEach((s, idx) => {
                const y = L.p1TableStart.y - (idx * (L.p1RowHeight || 16.5));
                draw(page1, s.index, { x: baseX1, y }, 9.5);
                draw(page1, s.name, { x: baseX1 + 23, y }, 9.5);
                draw(page1, s.storage, { x: baseX1 + 198, y }, 8.5);
            });
        }

        // เติมข้อมูลหน้า 2
        if (page2) {
            draw(page2, rec.jobCode, L.p2JobCode, 10);
            draw(page2, dateOnly, L.p2Date, 10);
            mark(page2, rateInfo.rate === 1, L.p2Rate1);
            mark(page2, rateInfo.rate === 2, L.p2Rate2);
            mark(page2, rateInfo.rate === 3, L.p2Rate3);
            mark(page2, rateInfo.rate === 4, L.p2Rate4);
            mark(page2, rec.serviceRateType === 'อัตราปกติ', L.p2RateRegular);
            mark(page2, rec.serviceRateType === 'อัตราเร่งด่วน', L.p2RateUrgent);
            draw(page2, rec.fullName, L.signNameP2, 9.5);
            draw(page2, dateOnly, L.signDateP2, 9.5);

            const p2Samples = samples.slice(p1RowCount);
            const baseX2 = L.p2TableStart ? L.p2TableStart.x : 52;
            const startY2 = L.p2TableStart ? L.p2TableStart.y : 588;
            p2Samples.slice(0, 21).forEach((s, idx) => {
                const y = startY2 - (idx * L.p2RowHeight);
                draw(page2, s.index, { x: baseX2, y }, 9.5);
                draw(page2, s.name, { x: baseX2 + 23, y }, 9.5);
                draw(page2, s.storage, { x: baseX2 + 198, y }, 8.5);
            });
        }

        // 8. สั่งดาวน์โหลดเป็นไฟล์ .pdf ทันที
        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        triggerFileDownload(url, `ChE-RMUTT-${layoutKey}_${rec.jobCode}.pdf`);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast(`ดาวน์โหลดไฟล์ PDF (${rec.jobCode}) เรียบร้อยแล้ว`, 'success');

    } catch (err) {
        console.error('PDF generation error:', err);
        showToast(err.message || 'ไม่สามารถสร้างไฟล์ PDF ได้', 'error');
    }
}

// ฟังก์ชันช่วยตีตารางพิกัด (X, Y) แบบละเอียด (เส้นย่อยทุก 10 pt / เส้นหลักทุก 50 pt)
function drawDebugGrid(page, font, rgb) {
    const { width, height } = page.getSize();
    const red = rgb(0.9, 0.15, 0.15);
    const blue = rgb(0.1, 0.35, 0.85);

    for (let x = 0; x <= width; x += 10) {
        const isMajor = x % 50 === 0;
        page.drawLine({
            start: { x, y: 0 },
            end: { x, y: height },
            thickness: isMajor ? 0.6 : 0.2,
            color: isMajor ? red : blue,
            opacity: isMajor ? 0.55 : 0.2
        });
        if (x % 20 === 0) {
            page.drawText(String(x), { x: x + 1, y: 8, size: 7, font, color: red });
            page.drawText(String(x), { x: x + 1, y: height - 14, size: 7, font, color: red });
        }
    }

    for (let y = 0; y <= height; y += 10) {
        const isMajor = y % 50 === 0;
        page.drawLine({
            start: { x: 0, y },
            end: { x: width, y },
            thickness: isMajor ? 0.6 : 0.2,
            color: isMajor ? red : blue,
            opacity: isMajor ? 0.55 : 0.2
        });
        if (y % 20 === 0) {
            page.drawText(String(y), { x: 4, y: y + 1, size: 7, font, color: red });
            page.drawText(String(y), { x: width - 22, y: y + 1, size: 7, font, color: red });
        }
    }

    for (let x = 50; x < width; x += 50) {
        for (let y = 50; y < height; y += 50) {
            page.drawText(`${x},${y}`, {
                x: x + 2,
                y: y + 2,
                size: 6.5,
                font,
                color: red,
                opacity: 0.75
            });
        }
    }
}
