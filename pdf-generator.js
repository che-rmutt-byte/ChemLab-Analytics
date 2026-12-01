/**
 * ============================================================================
 * pdf-generator.js
 * เติมข้อมูลคำขอทดสอบลงบนไฟล์ PDF ต้นฉบับจริง (A4: กว้าง 595 x สูง 842 pt)
 * จุดพิกัด (0, 0) ของ PDF อยู่ที่มุมล่างซ้าย (X เพิ่มไปทางขวา, Y เพิ่มขึ้นด้านบน)
 * ============================================================================
 */

// ปรับเป็น true ชั่วคราวถ้าต้องการให้ตีตารางพิกัด (X, Y) ทับลงบน PDF เพื่อเช็กตำแหน่งเป๊ะๆ false
const DEBUG_GRID = true;

// ลิงก์ฟอนต์ภาษาไทย Sarabun (.ttf) สำหรับฝังลงใน PDF
const THAI_FONT_URL = 'fonts/THSarabun.ttf'; // ฟอนต์ TH SarabunPSK ที่วางไว้ในโฟลเดอร์ fonts/

// ตารางพิกัด (X, Y) เบื้องต้นสำหรับแต่ละฟอร์ม (สามารถปรับตัวเลขขยับขึ้น-ลง ซ้าย-ขวาได้ทันที)
const PDF_LAYOUTS = {
    // ------------------------------------------------------------------------
    // ฟอร์ม 01 (อาจารย์และนักศึกษาภาควิชาวิศวกรรมเคมีและวัสดุ)
    // ------------------------------------------------------------------------
    '01': {
        jobCode: { x: 420, y: 730 },
        date: { x: 420, y: 715 },
        rate1: { x: 452, y: 711 },
        rate2: { x: 478, y: 711 },
        rate3: { x: 504, y: 711 },
        rate4: { x: 530, y: 700 },
        fullName: { x: 115, y: 653 },
        email: { x: 385, y: 653 },
        phone: { x: 100, y: 636 },
        ccEmail: { x: 398, y: 636 },
        advisor: { x: 115, y: 618 },
        statusUndergrad: { x: 110, y: 600 },
        statusMaster: { x: 202, y: 600 },
        statusLecturer: { x: 295, y: 600 },
        researchGrant: { x: 395, y: 600 },
        receiptName: { x: 95, y: 565 },
        receiptTaxId: { x: 135, y: 548 },
        receiptAddress: { x: 100, y: 530 },
        reportSame: { x: 175, y: 512 },
        reportName: { x: 95, y: 495 },
        reportAddress: { x: 100, y: 478 },
        shippingSame: { x: 165, y: 460 },
        shippingName: { x: 95, y: 443 },
        shippingAddress: { x: 100, y: 426 },
        docSelf: { x: 235, y: 385 },
        docPost: { x: 315, y: 385 },
        sampleCount: { x: 165, y: 278 },
        storageRoom: { x: 410, y: 278 },
        storageCool: { x: 468, y: 278 },
        storageDesic: { x: 505, y: 278 },
        dispReturn: { x: 165, y: 260 },
        dispNoReturn: { x: 210, y: 260 },
        hazFlammable: { x: 405, y: 260 },
        hazOdor: { x: 455, y: 260 },
        hazOther: { x: 492, y: 260 },
        signNameP1: { x: 145, y: 78 },
        signDateP1: { x: 150, y: 60 },
        // พิกัดหน้าที่ 2
        p2JobCode: { x: 475, y: 745 },
        p2Date: { x: 455, y: 728 },
        p2Rate1: { x: 452, y: 711 },
        p2Rate2: { x: 478, y: 711 },
        p2Rate3: { x: 504, y: 711 },
        p2Rate4: { x: 530, y: 711 },
        p2TableStartY: 612,
        p2RowHeight: 20.5,
        signNameP2: { x: 145, y: 78 },
        signDateP2: { x: 150, y: 60 }
    },
    // ------------------------------------------------------------------------
    // ฟอร์ม 02 (บุคคลภายนอก)
    // ------------------------------------------------------------------------
    '02': {
        jobCode: { x: 475, y: 745 },
        date: { x: 455, y: 728 },
        rate1: { x: 452, y: 711 },
        rate2: { x: 478, y: 711 },
        rate3: { x: 504, y: 711 },
        rate4: { x: 530, y: 711 },
        fullName: { x: 115, y: 653 },
        email: { x: 385, y: 653 },
        phone: { x: 100, y: 636 },
        ccEmail: { x: 398, y: 636 },
        organization: { x: 95, y: 618 },
        receiptName: { x: 95, y: 580 },
        receiptTaxId: { x: 135, y: 563 },
        receiptAddress: { x: 100, y: 545 },
        reportSame: { x: 175, y: 527 },
        reportName: { x: 95, y: 510 },
        reportAddress: { x: 100, y: 493 },
        shippingSame: { x: 165, y: 475 },
        shippingName: { x: 95, y: 458 },
        shippingAddress: { x: 100, y: 441 },
        docSelf: { x: 235, y: 400 },
        docPost: { x: 315, y: 400 },
        sampleCount: { x: 165, y: 290 },
        storageRoom: { x: 410, y: 290 },
        storageCool: { x: 468, y: 290 },
        storageDesic: { x: 505, y: 290 },
        dispReturn: { x: 165, y: 272 },
        dispNoReturn: { x: 210, y: 272 },
        hazFlammable: { x: 405, y: 272 },
        hazOdor: { x: 455, y: 272 },
        hazOther: { x: 492, y: 272 },
        signNameP1: { x: 145, y: 78 },
        signDateP1: { x: 150, y: 60 },
        // พิกัดหน้าที่ 2
        p2JobCode: { x: 475, y: 745 },
        p2Date: { x: 455, y: 728 },
        p2Rate1: { x: 452, y: 711 },
        p2Rate2: { x: 478, y: 711 },
        p2Rate3: { x: 504, y: 711 },
        p2Rate4: { x: 530, y: 711 },
        p2TableStartY: 612,
        p2RowHeight: 20.5,
        signNameP2: { x: 145, y: 78 },
        signDateP2: { x: 150, y: 60 }
    }
};

let cachedThaiFontBytes = null;

async function generateOfficialPdf(rec) {
    try {
        const inst = String(rec.instrument || 'BET').toUpperCase();
        const rateInfo = (typeof determineRateAndForm === 'function')
            ? determineRateAndForm(rec.organization, rec.receipt?.taxId)
            : { rate: 4, formType: '02' };
        const formType = rateInfo.formType; // '01' เฉพาะบุคลากร/นศ.ภาควิชาฯ + เลขผู้เสียภาษี 0994000153180 เท่านั้น
        const isInternal = formType === '01';
        const pdfPath = `forms/form-${formType}-${inst}.pdf`;

        // 1. โหลดไฟล์ PDF ต้นฉบับ
        const pdfRes = await fetch(pdfPath);
        if (!pdfRes.ok) {
            throw new Error(`ไม่พบไฟล์ต้นฉบับ ${pdfPath} (กรุณาเช็กว่าวางไฟล์ไว้ในโฟลเดอร์ forms/ แล้ว)`);
        }
        const existingPdfBytes = await pdfRes.arrayBuffer();

        // 2. โหลดฟอนต์ภาษาไทย (เก็บแคชไว้ใช้ครั้งถัดไป)
        if (!cachedThaiFontBytes) {
            const fontRes = await fetch(THAI_FONT_URL);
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
        const L = PDF_LAYOUTS[formType];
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

        // โหมดช่วยดูพิกัด (เปิดเมื่อ DEBUG_GRID = true)
        if (DEBUG_GRID) {
            pages.forEach(p => drawDebugGrid(p, thaiFont, rgb));
        }

        let dateOnly = String(rec.createdAt || '').split(' ')[0];
        if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(dateOnly)) {
            const parsed = new Date(rec.createdAt);
            if (!isNaN(parsed.getTime())) {
                const d = String(parsed.getDate()).padStart(2, '0');
                const m = String(parsed.getMonth() + 1).padStart(2, '0');
                const y = parsed.getFullYear(); // ถ้าอยากได้ปี พ.ศ. ให้แก้เป็น parsed.getFullYear() + 543
                dateOnly = `${d}/${m}/${y}`;
            }
        }

        // 4. เติมข้อมูลหน้า 1
        draw(page1, rec.jobCode, L.jobCode, 10);
        draw(page1, dateOnly, L.date, 10);
        mark(page1, rateInfo.rate === 1, L.rate1);
        mark(page1, rateInfo.rate === 2, L.rate2);
        mark(page1, rateInfo.rate === 3, L.rate3);
        mark(page1, rateInfo.rate === 4, L.rate4);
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

        // การรับเอกสาร
        const docDel = rec.docDelivery || [];
        mark(page1, docDel.includes('ด้วยตนเอง'), L.docSelf);
        mark(page1, docDel.includes('ทางไปรษณีย์'), L.docPost);

        // ข้อมูลตัวอย่าง, การเก็บ, การรับคืน, อันตราย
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
        mark(page1, haz.some(h => h.startsWith('อื่นๆ')), L.hazOther);

        // ลงนามหน้า 1
        draw(page1, rec.fullName, L.signNameP1, 9.5);
        draw(page1, dateOnly, L.signDateP1, 9.5);

        // 5. เติมตารางรายชื่อตัวอย่าง (BET เริ่มหน้า 2, ส่วน CHNS/FTIR/TGA มี 4 แถวที่หน้า 1 + ต่อหน้า 2)
        const p1RowCount = inst === 'BET' ? 0 : 4;
        if (p1RowCount > 0) {
            samples.slice(0, p1RowCount).forEach((s, idx) => {
                const y = 205 - (idx * 18); // พิกัดตาราง 4 แถวล่างหน้า 1
                draw(page1, s.index, { x: 48, y }, 9.5);
                draw(page1, s.name, { x: 75, y }, 9.5);
                draw(page1, s.storage, { x: 245, y }, 8.5);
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
            draw(page2, rec.fullName, L.signNameP2, 9.5);
            draw(page2, dateOnly, L.signDateP2, 9.5);

            const p2Samples = samples.slice(p1RowCount);
            p2Samples.slice(0, 21).forEach((s, idx) => {
                const y = L.p2TableStartY - (idx * L.p2RowHeight);
                draw(page2, s.index, { x: 48, y }, 9.5);
                draw(page2, s.name, { x: 75, y }, 9.5);
                draw(page2, s.storage, { x: 245, y }, 8.5);
            });
        }

        // 6. สั่งดาวน์โหลดเป็นไฟล์ .pdf ทันที
        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        triggerFileDownload(url, `ChE-RMUTT-${formType}_${inst}_${rec.jobCode}.pdf`);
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

    // 1. เส้นแนวตั้ง (แกน X) ทุก 10 pt
    for (let x = 0; x <= width; x += 10) {
        const isMajor = x % 50 === 0;
        page.drawLine({
            start: { x, y: 0 },
            end: { x, y: height },
            thickness: isMajor ? 0.6 : 0.2,
            color: isMajor ? red : blue,
            opacity: isMajor ? 0.55 : 0.2
        });

        // ตัวเลขแกน X ทุก 20 pt ที่ขอบล่างและขอบบน
        if (x % 20 === 0) {
            page.drawText(String(x), { x: x + 1, y: 8, size: 7, font, color: red });
            page.drawText(String(x), { x: x + 1, y: height - 14, size: 7, font, color: red });
        }
    }

    // 2. เส้นแนวนอน (แกน Y) ทุก 10 pt
    for (let y = 0; y <= height; y += 10) {
        const isMajor = y % 50 === 0;
        page.drawLine({
            start: { x: 0, y },
            end: { x: width, y },
            thickness: isMajor ? 0.6 : 0.2,
            color: isMajor ? red : blue,
            opacity: isMajor ? 0.55 : 0.2
        });

        // ตัวเลขแกน Y ทุก 20 pt ที่ขอบซ้ายและขอบขวา
        if (y % 20 === 0) {
            page.drawText(String(y), { x: 4, y: y + 1, size: 7, font, color: red });
            page.drawText(String(y), { x: width - 22, y: y + 1, size: 7, font, color: red });
        }
    }

    // 3. พิมพ์เลขพิกัด "x,y" ตรงจุดตัดเส้นหลักสีแดงทุก 50 pt กลางหน้ากระดาษ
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
