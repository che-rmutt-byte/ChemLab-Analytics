/**
 * ============================================================================
 * pdf-generator.js
 * เติมข้อมูลลงบนไฟล์ PDF ต้นฉบับทั้ง 8 แบบฟอร์ม, แบบฟอร์มแจ้งค่าบริการ,
 * ใบแจ้งค่าทดสอบ และใบแจ้งหนี้ (A4: 595 x 842 pt)
 * ============================================================================
 */

const DEBUG_GRID = false;
const THAI_FONT_URL = 'fonts/THSarabun.ttf';
const VICE_HEAD_SIGN_URL = 'signatures/vice-head-sign.png';
const FINANCE_SIGN_URL = 'signatures/finance-sign.png';

// รายชื่อเจ้าหน้าที่ผู้รับผิดชอบแต่ละเครื่องมือ
const INSTRUMENT_STAFF = {
    BET: 'นาย ภูษณะ  สมพันธ์',
    CHNS: 'นางสาว ละอองทิพย์  ยุวรรณศรี',
    TGA: 'นางสาว นภาพร รัศมีเฟื่องฟู',
    FTIR: 'นางสาว ปวีณา  พลัดพราก'
};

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
    signDateP2: { x: 150, y: 60 },
    staffNameP2: { x: 410, y: 78 },
    staffDateP2: { x: 415, y: 60 }
};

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
    signDateP2: { x: 150, y: 60 },
    staffNameP2: { x: 410, y: 78 },
    staffDateP2: { x: 415, y: 60 }
};

const PDF_LAYOUTS = {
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
        signDateP1: { x: 150, y: 77 },
        staffNameP1: { x: 410, y: 95 },
        staffDateP1: { x: 415, y: 77 }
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
        signDateP1: { x: 150, y: 77 },
        staffNameP1: { x: 410, y: 95 },
        staffDateP1: { x: 415, y: 77 }
    },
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
        signDateP1: { x: 150, y: 65 },
        staffNameP1: { x: 410, y: 82 },
        staffDateP1: { x: 415, y: 65 }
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
        signDateP1: { x: 150, y: 65 },
        staffNameP1: { x: 410, y: 82 },
        staffDateP1: { x: 415, y: 65 }
    },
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
        signDateP1: { x: 150, y: 65 },
        staffNameP1: { x: 410, y: 82 },
        staffDateP1: { x: 415, y: 65 }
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
        signDateP1: { x: 150, y: 65 },
        staffNameP1: { x: 410, y: 82 },
        staffDateP1: { x: 415, y: 65 }
    },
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
        signDateP1: { x: 150, y: 65 },
        staffNameP1: { x: 410, y: 82 },
        staffDateP1: { x: 415, y: 65 }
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
        signDateP1: { x: 150, y: 65 },
        staffNameP1: { x: 410, y: 82 },
        staffDateP1: { x: 415, y: 65 }
    },

    // แบบฟอร์มแจ้งค่าบริการ (forms/form-service-fee.pdf)
    'SERVICE-FEE': {
        jobCode: { x: 430, y: 742 },
        date: { x: 415, y: 724 },
        rateRegular: { x: 378, y: 706 },
        rateUrgent: { x: 465, y: 706 },
        language: { x: 120, y: 660 },
        customerName: { x: 225, y: 643 },
        address: { x: 105, y: 625 },
        taxId: { x: 185, y: 606 },
        phone: { x: 155, y: 588 },
        email: { x: 85, y: 570 },
        ccEmail: { x: 335, y: 570 },
        rate1: { x: 118, y: 472 },
        rate2: { x: 168, y: 472 },
        rate3: { x: 218, y: 472 },
        rate4: { x: 268, y: 472 },
        s2Urgent: { x: 318, y: 472 },
        s2OutOfHours: { x: 382, y: 472 },
        s2OtherChk: { x: 432, y: 472 },
        s2OtherText: { x: 465, y: 472 },
        eqTga: { x: 195, y: 444 },
        eqFtir: { x: 265, y: 444 },
        eqChns: { x: 315, y: 444 },
        eqBet: { x: 365, y: 444 },
        tableStart: { x: 52, y: 400 },
        rowHeight: 19,
        subtotal: { x: 440, y: 305 },
        discount: { x: 440, y: 286 },
        grandTotal: { x: 440, y: 267 },
        testerName: { x: 115, y: 218 },
        testerDate: { x: 125, y: 200 },
        viceHeadSignImg: { x: 390, y: 232 },
        viceHeadDate: { x: 410, y: 200 },
        // ส่วนที่ 3: เจ้าหน้าที่การเงิน
        invoiceNo: { x: 155, y: 155 },
        s3InvoiceDate: { x: 395, y: 155 },
        s3TransferBank: { x: 132, y: 118 },
        s3TransferDate: { x: 345, y: 118 }
    },

    // ========================================================================
    // 6. ใบแจ้งค่าทดสอบ (forms/form-test-fee-notice.pdf)
    // ========================================================================
    'TEST-FEE-NOTICE': {
        dearJobCode: { x: 95, y: 742 },
        reqJobCode: { x: 175, y: 672 },
        amountBaht: { x: 265, y: 672 },
        receiptBlockStart: { x: 72, y: 445 },
        reportBlockStart: { x: 72, y: 332 },
        lineHeight: 19
    },

    // ========================================================================
    // 7. ใบแจ้งหนี้ (forms/form-invoice.pdf)
    // ========================================================================
    'INVOICE': {
        invoiceDate: { x: 435, y: 718 },
        jobCode: { x: 452, y: 697 },
        quoteNo: { x: 472, y: 676 },
        customerName: { x: 105, y: 632 },
        address: { x: 98, y: 586 },
        taxId: { x: 175, y: 540 },
        phone: { x: 95, y: 518 },
        email: { x: 105, y: 496 },
        ccEmail: { x: 380, y: 496 },
        tableStart: { x: 68, y: 428 },
        rowHeight: 28,
        subtotal: { x: 485, y: 245 },
        discount: { x: 485, y: 222 },
        grandTotal: { x: 485, y: 199 },
        bahtText: { x: 175, y: 175 },
        financeSignImg: { x: 255, y: 68 }
    }
};

let cachedThaiFontBytes = null;
let cachedViceHeadSignBytes = null;
let cachedFinanceSignBytes = null;

function formatThaiDateOnly(rawVal) {
    let dateOnly = String(rawVal || '').split(' ')[0];
    if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(dateOnly)) {
        const parsed = new Date(rawVal);
        if (!isNaN(parsed.getTime())) {
            const d = String(parsed.getDate()).padStart(2, '0');
            const m = String(parsed.getMonth() + 1).padStart(2, '0');
            const y = parsed.getFullYear();
            dateOnly = `${d}/${m}/${y}`;
        }
    }
    return dateOnly;
}

function formatTransferDateForForm(rawVal) {
    const str = String(rawVal || '').trim();
    if (!str) return '';
    const slashMatch = str.match(/(\d{1,2}\/\d{1,2}\/\d{4})/);
    if (slashMatch) return slashMatch[1];
    const thaiMonths = {
        'ม.ค.': '01', 'ก.พ.': '02', 'มี.ค.': '03', 'เม.ย.': '04',
        'พ.ค.': '05', 'มิ.ย.': '06', 'ก.ค.': '07', 'ส.ค.': '08',
        'ก.ย.': '09', 'ต.ค.': '10', 'พ.ย.': '11', 'ธ.ค.': '12'
    };
    const thMatch = str.match(/(\d{1,2})\s*(ม\.ค\.|ก\.พ\.|มี\.ค\.|เม\.ย\.|พ\.ค\.|มิ\.ย\.|ก\.ค\.|ส\.ค\.|ก\.ย\.|ต\.ค\.|พ\.ย\.|ธ\.ค\.)\s*(\d{4})/);
    if (thMatch) {
        return `${thMatch[1].padStart(2, '0')}/${thaiMonths[thMatch[2]] || '01'}/${thMatch[3]}`;
    }
    return formatThaiDateOnly(str);
}

function formatThaiFullDate(dateObj = new Date()) {
    const months = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    const d = dateObj.getDate();
    const m = months[dateObj.getMonth()];
    const y = dateObj.getFullYear() + 543;
    return `${d} ${m} ${y}`;
}

function formatJobCodeWithHyphen(jobCode) {
    return String(jobCode || '').replace(/^([A-Z]+)(\d+)$/, '$1-$2');
}

function formatMoney2Dec(num) {
    return Number(num || 0).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// แปลงตัวเลขเป็นข้อความบาทไทย (รองรับทศนิยมสตางค์)
function numberToThaiBahtText(amount) {
    const num = Number(amount || 0);
    if (isNaN(num) || num === 0) return 'ศูนย์บาทถ้วน';
    const digits = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
    const positions = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน', 'ล้าน'];

    const convertInt = (nStr) => {
        let res = '';
        const len = nStr.length;
        for (let i = 0; i < len; i++) {
            const d = parseInt(nStr[i], 10);
            const pos = (len - i - 1) % 6;
            if (d === 0) {
                if (pos === 0 && len - i - 1 > 0) res += 'ล้าน';
                continue;
            }
            if (pos === 1 && d === 1) res += 'สิบ';
            else if (pos === 1 && d === 2) res += 'ยี่สิบ';
            else if (pos === 0 && d === 1 && len > 1 && nStr[i - 1] !== '0') res += 'เอ็ด';
            else res += digits[d] + positions[pos];
            if (pos === 0 && len - i - 1 > 0) res += 'ล้าน';
        }
        return res;
    };

    const [intPart, decPart] = num.toFixed(2).split('.');
    let result = convertInt(intPart) + 'บาท';
    if (decPart === '00') {
        result += 'ถ้วน';
    } else {
        result += convertInt(decPart) + 'สตางค์';
    }
    return result;
}

// ตัดข้อความยาวให้ขึ้นบรรทัดใหม่พอดีกับความกว้างคอลัมน์
function wrapThaiText(text, maxChars = 75) {
    const raw = String(text || '').trim();
    if (!raw) return [];
    const lines = [];
    raw.split(/\r?\n/).forEach(paragraph => {
        let current = '';
        paragraph.split(' ').forEach(word => {
            if ((current + ' ' + word).trim().length <= maxChars) {
                current = (current + ' ' + word).trim();
            } else {
                if (current) lines.push(current);
                while (word.length > maxChars) {
                    lines.push(word.slice(0, maxChars));
                    word = word.slice(maxChars);
                }
                current = word;
            }
        });
        if (current) lines.push(current);
    });
    return lines;
}

function uint8ToBase64(uint8Array) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < uint8Array.length; i += chunk) {
        binary += String.fromCharCode.apply(null, uint8Array.subarray(i, i + chunk));
    }
    return btoa(binary);
}

// ============================================================================
// 1. สร้าง PDF ใบคำขอรับบริการทดสอบ (ChE-RMUTT-01 / 02)
// ============================================================================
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

        const pdfRes = await fetch(pdfPath);
        if (!pdfRes.ok) {
            throw new Error(`ไม่พบไฟล์ต้นฉบับ ${pdfPath}`);
        }
        const existingPdfBytes = await pdfRes.arrayBuffer();

        if (!cachedThaiFontBytes) {
            const fontRes = await fetch(THAI_FONT_URL);
            if (!fontRes.ok) throw new Error(`ไม่พบไฟล์ฟอนต์ ${THAI_FONT_URL}`);
            cachedThaiFontBytes = await fontRes.arrayBuffer();
        }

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

        if (DEBUG_GRID) pages.forEach(p => drawDebugGrid(p, thaiFont, rgb));

        const dateOnly = formatThaiDateOnly(rec.createdAt);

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

        const docDel = rec.docDelivery || [];
        const langText = rec.reportLanguage === 'ไทย'
            ? 'ภาษาไทย'
            : (rec.reportLanguage === 'อังกฤษ' ? 'ภาษาอังกฤษ' : (rec.reportLanguage || ''));
        draw(page1, langText, L.reportLanguage, 9.5);
        mark(page1, rec.reportFormat === 'รับรอง', L.formatCertified);
        mark(page1, rec.reportFormat === 'ไม่รับรอง', L.formatUncertified);
        mark(page1, docDel.includes('ด้วยตนเอง'), L.docSelf);
        mark(page1, docDel.includes('ทางไปรษณีย์'), L.docPost);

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
        if (otherHazText && L.hazOther) {
            draw(page1, `(${otherHazText})`, { x: L.hazOther.x + 28, y: L.hazOther.y }, 9);
        }
        draw(page1, rec.otherDetail, L.otherDetail, 9.5);

        draw(page1, rec.fullName, L.signNameP1, 9.5);
        draw(page1, dateOnly, L.signDateP1, 9.5);

        const isSampleReceived = Number(rec.statusStep) >= 2;
        const staffName = INSTRUMENT_STAFF[inst] || '';
        const receivedDateOnly = rec.receivedAt ? formatThaiDateOnly(rec.receivedAt) : dateOnly;
        if (isSampleReceived && staffName) {
            draw(page1, staffName, L.staffNameP1, 9.5);
            draw(page1, receivedDateOnly, L.staffDateP1, 9.5);
        }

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

            if (isSampleReceived && staffName) {
                draw(page2, staffName, L.staffNameP2, 9.5);
                draw(page2, receivedDateOnly, L.staffDateP2, 9.5);
            }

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

// ============================================================================
// 2. สร้าง PDF แบบฟอร์มแจ้งค่าบริการ (forms/form-service-fee.pdf)
// ============================================================================
async function generateServiceFeePdf(rec) {
    try {
        const fee = rec.serviceFee;
        if (!fee) throw new Error('ยังไม่มีข้อมูลใบแจ้งค่าบริการสำหรับงานนี้');

        const inst = String(rec.instrument || 'BET').toUpperCase();
        const pdfPath = 'forms/form-service-fee.pdf';

        const pdfRes = await fetch(pdfPath);
        if (!pdfRes.ok) throw new Error(`ไม่พบไฟล์ต้นฉบับ ${pdfPath}`);
        const existingPdfBytes = await pdfRes.arrayBuffer();

        if (!cachedThaiFontBytes) {
            const fontRes = await fetch(THAI_FONT_URL);
            if (!fontRes.ok) throw new Error(`ไม่พบไฟล์ฟอนต์ ${THAI_FONT_URL}`);
            cachedThaiFontBytes = await fontRes.arrayBuffer();
        }

        const { PDFDocument, rgb } = PDFLib;
        const pdfDoc = await PDFDocument.load(existingPdfBytes);
        pdfDoc.registerFontkit(fontkit);
        const thaiFont = await pdfDoc.embedFont(cachedThaiFontBytes);

        const page = pdfDoc.getPages()[0];
        const L = PDF_LAYOUTS['SERVICE-FEE'];
        const black = rgb(0.05, 0.1, 0.2);
        const white = rgb(1, 1, 1);

        const draw = (text, pos, size = 10) => {
            if (!page || !pos || text === undefined || text === null || text === '') return;
            page.drawText(String(text), { x: pos.x, y: pos.y, size: size + 4, font: thaiFont, color: black });
        };

        const mark = (condition, pos) => {
            if (condition && page && pos) {
                page.drawText('/', { x: pos.x + 2, y: pos.y, size: 16, font: thaiFont, color: black });
            }
        };

        if (DEBUG_GRID) drawDebugGrid(page, thaiFont, rgb);

        const quoteDate = formatThaiDateOnly(fee.quoteDate || rec.createdAt);

        draw(rec.jobCode, L.jobCode, 10);
        draw(quoteDate, L.date, 10);
        mark(fee.serviceRateType === 'อัตราปกติ', L.rateRegular);
        mark(fee.serviceRateType === 'อัตราเร่งด่วน', L.rateUrgent);

        const langText = rec.reportLanguage === 'ไทย'
            ? 'ภาษาไทย'
            : (rec.reportLanguage === 'อังกฤษ' ? 'ภาษาอังกฤษ' : (rec.reportLanguage || ''));
        draw(langText, L.language, 9.5);
        draw(rec.receipt?.name || rec.fullName, L.customerName, 10);
        draw(rec.receipt?.address, L.address, 9.5);
        draw(rec.receipt?.taxId, L.taxId, 10);
        draw(rec.phone, L.phone, 10);
        draw(rec.email, L.email, 9.5);
        draw(rec.ccEmail, L.ccEmail, 9.5);

        const rateNum = Number(fee.rateNumber) || 4;
        mark(rateNum === 1, L.rate1);
        mark(rateNum === 2, L.rate2);
        mark(rateNum === 3, L.rate3);
        mark(rateNum === 4, L.rate4);
        mark(fee.serviceRateType === 'อัตราเร่งด่วน', L.s2Urgent);
        mark(Boolean(fee.outOfHours), L.s2OutOfHours);
        mark(Boolean(fee.otherRateText), L.s2OtherChk);
        if (fee.otherRateText) draw(fee.otherRateText, L.s2OtherText, 9);

        if (inst !== 'BET' && L.eqBet) {
            page.drawRectangle({ x: L.eqBet.x - 1, y: L.eqBet.y - 1, width: 11, height: 11, color: white });
        }
        mark(inst === 'TGA', L.eqTga);
        mark(inst === 'FTIR', L.eqFtir);
        mark(inst === 'CHNS', L.eqChns);

        const items = Array.isArray(fee.items) ? fee.items : [];
        const baseX = L.tableStart.x;
        items.slice(0, 5).forEach((it, idx) => {
            const y = L.tableStart.y - (idx * L.rowHeight);
            draw(idx + 1, { x: baseX, y }, 9.5);
            draw(it.name, { x: baseX + 35, y }, 9.5);
            draw(it.qty, { x: baseX + 235, y }, 9.5);
            draw(formatMoney2Dec(it.unitPrice), { x: baseX + 298, y }, 9.5);
            draw(formatMoney2Dec(it.amount), { x: baseX + 372, y }, 9.5);
            draw(it.note, { x: baseX + 442, y }, 9);
        });

        draw(formatMoney2Dec(fee.subtotal), L.subtotal, 10);
        draw(formatMoney2Dec(fee.discount), L.discount, 10);
        draw(formatMoney2Dec(fee.grandTotal), L.grandTotal, 10.5);

        const staffName = INSTRUMENT_STAFF[inst] || 'นาย ภูษณะ  สมพันธ์';
        if (L.testerName) {
            page.drawRectangle({ x: L.testerName.x - 10, y: L.testerName.y - 3, width: 150, height: 15, color: white });
            draw(`(${staffName})`, L.testerName, 9.5);
        }
        draw(quoteDate, L.testerDate, 9.5);

        if (fee.approvalStatus === 'APPROVED') {
            try {
                if (!cachedViceHeadSignBytes) {
                    const sigRes = await fetch(VICE_HEAD_SIGN_URL);
                    if (!sigRes.ok) throw new Error(`ไม่พบไฟล์ ${VICE_HEAD_SIGN_URL}`);
                    cachedViceHeadSignBytes = await sigRes.arrayBuffer();
                }
                if (cachedViceHeadSignBytes && L.viceHeadSignImg) {
                    const header = new Uint8Array(cachedViceHeadSignBytes.slice(0, 4));
                    const isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4E && header[3] === 0x47;
                    const sigImg = isPng
                        ? await pdfDoc.embedPng(cachedViceHeadSignBytes)
                        : await pdfDoc.embedJpg(cachedViceHeadSignBytes);

                    page.drawImage(sigImg, {
                        x: L.viceHeadSignImg.x,
                        y: L.viceHeadSignImg.y,
                        width: 90,
                        height: 32
                    });
                }
            } catch (sigErr) {
                console.error('Signature image error:', sigErr);
                showToast(`ไม่สามารถฝังรูปลายเซ็นได้: ${sigErr.message}`, 'error');
            }
            const approvedDateOnly = formatThaiDateOnly(fee.approvedAt || quoteDate);
            draw(approvedDateOnly, L.viceHeadDate, 9.5);
        }

        draw(`IV-${rec.jobCode}`, L.invoiceNo, 10.5);

        // เมื่อชำระเงินเรียบร้อย (ขั้นที่ 6 ขึ้นไป) เติมวันที่แจ้งหนี้ + ติ๊กโอนเงินเข้าบัญชี + วันที่โอน
        if (Number(rec.statusStep) >= 6 || rec.paymentVerifyStatus === 'VERIFIED') {
            const invDate = formatTransferDateForForm(rec.invoicedAt || fee.quoteDate || rec.createdAt);
            const transDate = formatTransferDateForForm(rec.paymentTransferDate || rec.invoicedAt || quoteDate);
            draw(invDate, L.s3InvoiceDate, 10);
            mark(true, L.s3TransferBank);
            draw(transDate, L.s3TransferDate, 10);
        }

        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        triggerFileDownload(url, `ServiceFee_${rec.jobCode}.pdf`);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast(`ดาวน์โหลดแบบฟอร์มแจ้งค่าบริการ (${rec.jobCode}) เรียบร้อยแล้ว`, 'success');

    } catch (err) {
        console.error('Service Fee PDF error:', err);
        showToast(err.message || 'ไม่สามารถสร้างแบบฟอร์มแจ้งค่าบริการ PDF ได้', 'error');
    }
}

// ============================================================================
// 3. สร้าง PDF ใบแจ้งค่าทดสอบ (forms/form-test-fee-notice.pdf)
//    (returnBytesOnly = true เมื่อสร้างส่งแนบอีเมล, false เมื่อกดดาวน์โหลดเอง)
// ============================================================================
async function generateTestFeeNoticePdf(rec, returnBytesOnly = false) {
    const pdfPath = 'forms/form-test-fee-notice.pdf';
    const pdfRes = await fetch(pdfPath);
    if (!pdfRes.ok) throw new Error(`ไม่พบไฟล์ต้นฉบับ ${pdfPath}`);
    const existingPdfBytes = await pdfRes.arrayBuffer();

    if (!cachedThaiFontBytes) {
        const fontRes = await fetch(THAI_FONT_URL);
        if (!fontRes.ok) throw new Error(`ไม่พบไฟล์ฟอนต์ ${THAI_FONT_URL}`);
        cachedThaiFontBytes = await fontRes.arrayBuffer();
    }

    const { PDFDocument, rgb } = PDFLib;
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    pdfDoc.registerFontkit(fontkit);
    const thaiFont = await pdfDoc.embedFont(cachedThaiFontBytes);

    const page = pdfDoc.getPages()[0];
    const L = PDF_LAYOUTS['TEST-FEE-NOTICE'];
    const black = rgb(0.05, 0.1, 0.2);

    const draw = (text, pos, size = 11) => {
        if (!page || !pos || !text) return;
        page.drawText(String(text), { x: pos.x, y: pos.y, size: size + 4, font: thaiFont, color: black });
    };

    const jobHyphen = formatJobCodeWithHyphen(rec.jobCode).replace('-', ' - ');
    const grandTotal = rec.serviceFee ? rec.serviceFee.grandTotal : 0;

    draw(jobHyphen, L.dearJobCode, 11);
    draw(jobHyphen, L.reqJobCode, 11);
    draw(formatMoney2Dec(grandTotal), L.amountBaht, 11);

    // ข้อ 2. ชื่อ - ที่อยู่ในการออกใบเสร็จรับเงิน
    const receiptLines = [
        ...wrapThaiText(rec.receipt?.name || rec.fullName, 78),
        ...wrapThaiText(rec.receipt?.address || '', 78),
        rec.receipt?.taxId ? `เลขประจำตัวผู้เสียภาษี ${rec.receipt.taxId}` : ''
    ].filter(Boolean);

    receiptLines.slice(0, 4).forEach((line, idx) => {
        draw(line, { x: L.receiptBlockStart.x, y: L.receiptBlockStart.y - (idx * L.lineHeight) }, 10.5);
    });

    // ข้อ 3. ชื่อ - ที่อยู่ในการติดต่อ / ส่งผลการทดสอบ
    const reportLines = [
        ...wrapThaiText(rec.report?.name || rec.fullName, 78),
        ...wrapThaiText(rec.report?.address || '', 78),
        rec.receipt?.taxId ? `เลขประจำตัวผู้เสียภาษี ${rec.receipt.taxId}` : ''
    ].filter(Boolean);

    reportLines.slice(0, 4).forEach((line, idx) => {
        draw(line, { x: L.reportBlockStart.x, y: L.reportBlockStart.y - (idx * L.lineHeight) }, 10.5);
    });

    const pdfBytes = await pdfDoc.save();
    if (returnBytesOnly) return pdfBytes;

    const url = URL.createObjectURL(new Blob([pdfBytes], { type: 'application/pdf' }));
    triggerFileDownload(url, `ใบแจ้งค่าทดสอบ_${rec.jobCode}.pdf`);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast(`ดาวน์โหลดใบแจ้งค่าทดสอบ (${rec.jobCode}) เรียบร้อยแล้ว`, 'success');
}

// ============================================================================
// 4. สร้าง PDF ใบแจ้งหนี้ (forms/form-invoice.pdf) พร้อมลายเซ็นเจ้าหน้าที่การเงิน
// ============================================================================
async function generateInvoicePdf(rec, returnBytesOnly = false) {
    const pdfPath = 'forms/form-invoice.pdf';
    const pdfRes = await fetch(pdfPath);
    if (!pdfRes.ok) throw new Error(`ไม่พบไฟล์ต้นฉบับ ${pdfPath}`);
    const existingPdfBytes = await pdfRes.arrayBuffer();

    if (!cachedThaiFontBytes) {
        const fontRes = await fetch(THAI_FONT_URL);
        if (!fontRes.ok) throw new Error(`ไม่พบไฟล์ฟอนต์ ${THAI_FONT_URL}`);
        cachedThaiFontBytes = await fontRes.arrayBuffer();
    }

    const { PDFDocument, rgb } = PDFLib;
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    pdfDoc.registerFontkit(fontkit);
    const thaiFont = await pdfDoc.embedFont(cachedThaiFontBytes);

    const page = pdfDoc.getPages()[0];
    const L = PDF_LAYOUTS['INVOICE'];
    const black = rgb(0.05, 0.1, 0.2);
    const white = rgb(1, 1, 1);

    const draw = (text, pos, size = 10) => {
        if (!page || !pos || text === undefined || text === null || text === '') return;
        page.drawText(String(text), { x: pos.x, y: pos.y, size: size + 4, font: thaiFont, color: black });
    };

    const fee = rec.serviceFee || {
        items: (rec.subTestItems || []).map(name => ({
            name,
            qty: `${rec.sampleCount || 1} ตัวอย่าง`,
            unitPrice: 0,
            amount: 0
        })),
        subtotal: 0,
        discount: 0,
        grandTotal: 0
    };

    // ส่วนหัวด้านขวา
    draw(formatThaiFullDate(new Date()), L.invoiceDate, 10);
    draw(formatJobCodeWithHyphen(rec.jobCode), L.jobCode, 10);
    draw(`IV-${rec.jobCode}`, L.quoteNo, 10);

    // ข้อมูลลูกค้า
    wrapThaiText(rec.receipt?.name || rec.fullName, 68).slice(0, 2).forEach((line, idx) => {
        draw(line, { x: L.customerName.x, y: L.customerName.y - (idx * 16) }, 10);
    });
    wrapThaiText(rec.receipt?.address || '', 72).slice(0, 2).forEach((line, idx) => {
        draw(line, { x: L.address.x, y: L.address.y - (idx * 16) }, 9.5);
    });
    draw(rec.receipt?.taxId, L.taxId, 10);
    draw(rec.phone, L.phone, 10);
    draw(rec.email, L.email, 9.5);

    // ปิดอีเมลตัวอย่างที่ติดมากับต้นฉบับตรงช่อง CC E-mail แล้วพิมพ์ของลูกค้าแทน
    if (L.ccEmail) {
        page.drawRectangle({ x: L.ccEmail.x - 2, y: L.ccEmail.y - 2, width: 170, height: 15, color: white });
        draw(rec.ccEmail, L.ccEmail, 9.5);
    }

    // ตารางรายการทดสอบ
    const bx = L.tableStart.x;
    (fee.items || []).slice(0, 5).forEach((it, idx) => {
        const y = L.tableStart.y - (idx * L.rowHeight);
        draw(idx + 1, { x: bx, y }, 9.5);
        wrapThaiText(it.name, 42).slice(0, 2).forEach((line, lIdx) => {
            draw(line, { x: bx + 32, y: y - (lIdx * 12) }, 9);
        });
        draw(it.qty, { x: bx + 245, y }, 9.5);
        draw(formatMoney2Dec(it.unitPrice), { x: bx + 332, y }, 9.5);
        draw(formatMoney2Dec(it.amount), { x: bx + 412, y }, 9.5);
    });

    // สรุปยอดเงินและจำนวนเงินตัวอักษร
    draw(formatMoney2Dec(fee.subtotal), L.subtotal, 10);
    draw(fee.discount ? formatMoney2Dec(fee.discount) : '-', L.discount, 10);
    draw(formatMoney2Dec(fee.grandTotal), L.grandTotal, 10.5);
    draw(numberToThaiBahtText(fee.grandTotal), L.bahtText, 10);

    // ฝังรูปภาพลายเซ็นเจ้าหน้าที่การเงิน (เสาวลักษณ์) ตรงช่องเจ้าหน้าที่ตรงกลางด้านล่าง
    try {
        if (!cachedFinanceSignBytes) {
            const sigRes = await fetch(FINANCE_SIGN_URL);
            if (sigRes.ok) cachedFinanceSignBytes = await sigRes.arrayBuffer();
        }
        if (cachedFinanceSignBytes && L.financeSignImg) {
            const header = new Uint8Array(cachedFinanceSignBytes.slice(0, 4));
            const isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4E && header[3] === 0x47;
            const sigImg = isPng
                ? await pdfDoc.embedPng(cachedFinanceSignBytes)
                : await pdfDoc.embedJpg(cachedFinanceSignBytes);

            page.drawImage(sigImg, {
                x: L.financeSignImg.x,
                y: L.financeSignImg.y,
                width: 85,
                height: 30
            });
        }
    } catch (e) {
        console.warn('Finance signature load skipped:', e);
    }

    const pdfBytes = await pdfDoc.save();
    if (returnBytesOnly) return pdfBytes;

    const url = URL.createObjectURL(new Blob([pdfBytes], { type: 'application/pdf' }));
    triggerFileDownload(url, `ใบแจ้งหนี้_${rec.jobCode}.pdf`);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast(`ดาวน์โหลดใบแจ้งหนี้ (${rec.jobCode}) เรียบร้อยแล้ว`, 'success');
}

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
