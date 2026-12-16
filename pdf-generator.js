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

// ============================================================================
// พิกัดของทั้ง 11 แบบฟอร์ม (อัปเดตตามค่าล่าสุด + พิกัดใบเสร็จรับเงินส่วนที่ 3)
// ============================================================================
const PDF_LAYOUTS = {
    "01-BET": {
        "jobCode": { "x": 420, "y": 727 },
        "date": { "x": 420, "y": 711 },
        "rate1": { "x": 421, "y": 698 },
        "rate2": { "x": 457, "y": 698 },
        "rate3": { "x": 493, "y": 698 },
        "rate4": { "x": 530, "y": 698 },
        "rateRegular": { "x": 301, "y": 683 },
        "rateUrgent": { "x": 422, "y": 683 },
        "fullName": { "x": 91, "y": 639 },
        "email": { "x": 385, "y": 640 },
        "phone": { "x": 91, "y": 620 },
        "ccEmail": { "x": 400, "y": 620 },
        "advisor": { "x": 91, "y": 601 },
        "statusUndergrad": { "x": 92, "y": 591 },
        "statusMaster": { "x": 180, "y": 591 },
        "statusLecturer": { "x": 268, "y": 591 },
        "researchGrant": { "x": 395, "y": 583 },
        "receiptName": { "x": 120, "y": 547 },
        "receiptTaxId": { "x": 120, "y": 528 },
        "receiptAddress": { "x": 120, "y": 510 },
        "reportSame": { "x": 135, "y": 498 },
        "reportName": { "x": 120, "y": 473 },
        "reportAddress": { "x": 120, "y": 453 },
        "shippingSame": { "x": 135, "y": 444 },
        "shippingName": { "x": 120, "y": 417 },
        "shippingAddress": { "x": 120, "y": 398 },
        "reportLanguage": { "x": 284, "y": 372 },
        "formatCertified": { "x": 454, "y": 381 },
        "formatUncertified": { "x": 503, "y": 381 },
        "docSelf": { "x": 226, "y": 358 },
        "docPost": { "x": 297, "y": 358 },
        "betSurface": { "x": 21, "y": 321 },
        "betPore": { "x": 21, "y": 302 },
        "betCo2": { "x": 21, "y": 285 },
        "condition": { "x": 132, "y": 265 },
        "sampleCount": { "x": 155, "y": 210 },
        "storageRoom": { "x": 404, "y": 212 },
        "storageCool": { "x": 462, "y": 212 },
        "storageDesic": { "x": 499, "y": 212 },
        "dispReturn": { "x": 148, "y": 193 },
        "dispNoReturn": { "x": 191, "y": 193 },
        "hazFlammable": { "x": 404, "y": 193 },
        "otherDetail": { "x": 155, "y": 173 },
        "hazOdor": { "x": 450, "y": 193 },
        "hazOther": { "x": 485, "y": 193 },
        "signNameP1": { "x": 75, "y": 103 },
        "signDateP1": { "x": 100, "y": 84 },
        "staffNameP1": { "x": 389, "y": 103 },
        "staffDateP1": { "x": 405, "y": 84 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 711 },
        "p2Rate1": { "x": 424, "y": 697 },
        "p2Rate2": { "x": 461, "y": 697 },
        "p2Rate3": { "x": 497, "y": 697 },
        "p2Rate4": { "x": 532, "y": 697 },
        "p2RateRegular": { "x": 304, "y": 683 },
        "p2RateUrgent": { "x": 425, "y": 683 },
        "p2TableStart": { "x": 27, "y": 576 },
        "p2ColNameX": 50,
        "p2ColStorageX": 225,
        "p2RowHeight": 18.5,
        "signNameP2": { "x": 78, "y": 78 },
        "signDateP2": { "x": 105, "y": 60 },
        "staffNameP2": { "x": 390, "y": 78 },
        "staffDateP2": { "x": 404, "y": 60 }
    },
    "02-BET": {
        "jobCode": { "x": 420, "y": 726 },
        "date": { "x": 420, "y": 710 },
        "rate1": { "x": 422, "y": 696 },
        "rate2": { "x": 457, "y": 696 },
        "rate3": { "x": 493, "y": 696 },
        "rate4": { "x": 528, "y": 696 },
        "rateRegular": { "x": 301, "y": 683 },
        "rateUrgent": { "x": 421, "y": 683 },
        "fullName": { "x": 91, "y": 642 },
        "email": { "x": 410, "y": 642 },
        "phone": { "x": 90, "y": 622 },
        "ccEmail": { "x": 410, "y": 622 },
        "organization": { "x": 90, "y": 604 },
        "receiptName": { "x": 120, "y": 570 },
        "receiptTaxId": { "x": 120, "y": 550 },
        "receiptAddress": { "x": 120, "y": 531 },
        "reportSame": { "x": 141, "y": 516 },
        "reportName": { "x": 120, "y": 495 },
        "reportAddress": { "x": 120, "y": 476 },
        "shippingSame": { "x": 141, "y": 460 },
        "shippingName": { "x": 120, "y": 441 },
        "shippingAddress": { "x": 120, "y": 421 },
        "reportLanguage": { "x": 288, "y": 397 },
        "formatCertified": { "x": 453, "y": 397 },
        "formatUncertified": { "x": 503, "y": 397 },
        "docSelf": { "x": 227, "y": 371 },
        "docPost": { "x": 297, "y": 371 },
        "betSurface": { "x": 22, "y": 337 },
        "betPore": { "x": 22, "y": 319 },
        "betCo2": { "x": 22, "y": 301 },
        "condition": { "x": 145, "y": 280 },
        "sampleCount": { "x": 155, "y": 224 },
        "storageRoom": { "x": 404, "y": 227 },
        "storageCool": { "x": 461, "y": 227 },
        "storageDesic": { "x": 499, "y": 227 },
        "dispReturn": { "x": 148, "y": 208 },
        "dispNoReturn": { "x": 191, "y": 208 },
        "hazFlammable": { "x": 405, "y": 208 },
        "otherDetail": { "x": 149, "y": 187 },
        "hazOdor": { "x": 449, "y": 207 },
        "hazOther": { "x": 485, "y": 208 },
        "signNameP1": { "x": 80, "y": 117 },
        "signDateP1": { "x": 97, "y": 100 },
        "staffNameP1": { "x": 385, "y": 117 },
        "staffDateP1": { "x": 400, "y": 100 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 710 },
        "p2Rate1": { "x": 425, "y": 696 },
        "p2Rate2": { "x": 461, "y": 696 },
        "p2Rate3": { "x": 497, "y": 696 },
        "p2Rate4": { "x": 533, "y": 696 },
        "p2RateRegular": { "x": 304, "y": 682 },
        "p2RateUrgent": { "x": 425, "y": 682 },
        "p2TableStart": { "x": 30, "y": 576 },
        "p2ColNameX": 53,
        "p2ColStorageX": 228,
        "p2RowHeight": 18.6,
        "signNameP2": { "x": 77, "y": 82 },
        "signDateP2": { "x": 100, "y": 62 },
        "staffNameP2": { "x": 390, "y": 83 },
        "staffDateP2": { "x": 400, "y": 62 }
    },
    "01-CHNS": {
        "jobCode": { "x": 420, "y": 722 },
        "date": { "x": 420, "y": 706 },
        "rate1": { "x": 421, "y": 693 },
        "rate2": { "x": 457, "y": 693 },
        "rate3": { "x": 493, "y": 693 },
        "rate4": { "x": 530, "y": 693 },
        "rateRegular": { "x": 301, "y": 679 },
        "rateUrgent": { "x": 422, "y": 679 },
        "fullName": { "x": 91, "y": 639 },
        "email": { "x": 385, "y": 640 },
        "phone": { "x": 91, "y": 620 },
        "ccEmail": { "x": 400, "y": 620 },
        "advisor": { "x": 91, "y": 601 },
        "statusUndergrad": { "x": 92, "y": 586 },
        "statusMaster": { "x": 180, "y": 586 },
        "statusLecturer": { "x": 268, "y": 586 },
        "researchGrant": { "x": 395, "y": 583 },
        "receiptName": { "x": 120, "y": 547 },
        "receiptTaxId": { "x": 120, "y": 528 },
        "receiptAddress": { "x": 120, "y": 510 },
        "reportSame": { "x": 135, "y": 493 },
        "reportName": { "x": 120, "y": 473 },
        "reportAddress": { "x": 120, "y": 453 },
        "shippingSame": { "x": 135, "y": 439 },
        "shippingName": { "x": 120, "y": 417 },
        "shippingAddress": { "x": 120, "y": 398 },
        "reportLanguage": { "x": 284, "y": 372 },
        "formatCertified": { "x": 454, "y": 376 },
        "formatUncertified": { "x": 503, "y": 376 },
        "docSelf": { "x": 226, "y": 353 },
        "docPost": { "x": 297, "y": 353 },
        "chnsCHN": { "x": 127, "y": 316 },
        "chnsCHNS": { "x": 170, "y": 316 },
        "chnsS": { "x": 219, "y": 316 },
        "chnsProtein": { "x": 250, "y": 316 },
        "sampleCount": { "x": 155, "y": 273 },
        "storageRoom": { "x": 404, "y": 275 },
        "storageCool": { "x": 460, "y": 275 },
        "storageDesic": { "x": 497, "y": 275 },
        "dispReturn": { "x": 147, "y": 256 },
        "dispNoReturn": { "x": 191, "y": 256 },
        "hazFlammable": { "x": 403, "y": 256 },
        "otherDetail": { "x": 155, "y": 238 },
        "hazOdor": { "x": 450, "y": 257 },
        "hazOther": { "x": 485, "y": 257 },
        "p1TableStart": { "x": 29, "y": 150 },
        "p1ColNameX": 52,
        "p1ColStorageX": 227,
        "p1RowHeight": 18.5,
        "signNameP1": { "x": 80, "y": 60 },
        "signDateP1": { "x": 90, "y": 43 },
        "staffNameP1": { "x": 385, "y": 60 },
        "staffDateP1": { "x": 400, "y": 43 },
        "p2JobCode": { "x": 420, "y": 721 },
        "p2Date": { "x": 420, "y": 707 },
        "p2Rate1": { "x": 424, "y": 693 },
        "p2Rate2": { "x": 461, "y": 693 },
        "p2Rate3": { "x": 497, "y": 693 },
        "p2Rate4": { "x": 532, "y": 693 },
        "p2RateRegular": { "x": 304, "y": 679 },
        "p2RateUrgent": { "x": 424, "y": 679 },
        "p2TableStart": { "x": 27, "y": 572 },
        "p2ColNameX": 50,
        "p2ColStorageX": 225,
        "p2RowHeight": 18.6,
        "signNameP2": { "x": 78, "y": 78 },
        "signDateP2": { "x": 105, "y": 60 },
        "staffNameP2": { "x": 390, "y": 78 },
        "staffDateP2": { "x": 404, "y": 60 }
    },
    "02-CHNS": {
        "jobCode": { "x": 420, "y": 726 },
        "date": { "x": 420, "y": 710 },
        "rate1": { "x": 422, "y": 696 },
        "rate2": { "x": 457, "y": 696 },
        "rate3": { "x": 493, "y": 696 },
        "rate4": { "x": 528, "y": 696 },
        "rateRegular": { "x": 301, "y": 683 },
        "rateUrgent": { "x": 421, "y": 683 },
        "fullName": { "x": 91, "y": 642 },
        "email": { "x": 410, "y": 642 },
        "phone": { "x": 90, "y": 622 },
        "ccEmail": { "x": 410, "y": 622 },
        "organization": { "x": 90, "y": 604 },
        "receiptName": { "x": 120, "y": 570 },
        "receiptTaxId": { "x": 120, "y": 550 },
        "receiptAddress": { "x": 120, "y": 531 },
        "reportSame": { "x": 140, "y": 516 },
        "reportName": { "x": 120, "y": 495 },
        "reportAddress": { "x": 120, "y": 476 },
        "shippingSame": { "x": 140, "y": 460 },
        "shippingName": { "x": 120, "y": 441 },
        "shippingAddress": { "x": 120, "y": 421 },
        "reportLanguage": { "x": 288, "y": 397 },
        "formatCertified": { "x": 453, "y": 397 },
        "formatUncertified": { "x": 503, "y": 397 },
        "docSelf": { "x": 225, "y": 371 },
        "docPost": { "x": 297, "y": 371 },
        "chnsCHN": { "x": 126, "y": 335 },
        "chnsCHNS": { "x": 171, "y": 335 },
        "chnsS": { "x": 218, "y": 335 },
        "chnsProtein": { "x": 251, "y": 335 },
        "sampleCount": { "x": 155, "y": 290 },
        "storageRoom": { "x": 403, "y": 291 },
        "storageCool": { "x": 460, "y": 291 },
        "storageDesic": { "x": 499, "y": 291 },
        "dispReturn": { "x": 148, "y": 273 },
        "dispNoReturn": { "x": 190, "y": 273 },
        "hazFlammable": { "x": 403, "y": 273 },
        "otherDetail": { "x": 155, "y": 254 },
        "hazOdor": { "x": 451, "y": 273 },
        "hazOther": { "x": 484, "y": 273 },
        "p1TableStart": { "x": 30, "y": 165 },
        "p1ColNameX": 53,
        "p1ColStorageX": 228,
        "p1RowHeight": 18.5,
        "signNameP1": { "x": 80, "y": 72 },
        "signDateP1": { "x": 100, "y": 54 },
        "staffNameP1": { "x": 385, "y": 72 },
        "staffDateP1": { "x": 400, "y": 54 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 710 },
        "p2Rate1": { "x": 425, "y": 696 },
        "p2Rate2": { "x": 461, "y": 696 },
        "p2Rate3": { "x": 497, "y": 696 },
        "p2Rate4": { "x": 533, "y": 696 },
        "p2RateRegular": { "x": 304, "y": 682 },
        "p2RateUrgent": { "x": 425, "y": 682 },
        "p2TableStart": { "x": 30, "y": 576 },
        "p2ColNameX": 53,
        "p2ColStorageX": 228,
        "p2RowHeight": 18.5,
        "signNameP2": { "x": 77, "y": 82 },
        "signDateP2": { "x": 100, "y": 62 },
        "staffNameP2": { "x": 390, "y": 83 },
        "staffDateP2": { "x": 400, "y": 62 }
    },
    "01-FTIR": {
        "jobCode": { "x": 420, "y": 726 },
        "date": { "x": 420, "y": 710 },
        "rate1": { "x": 421, "y": 697 },
        "rate2": { "x": 457, "y": 697 },
        "rate3": { "x": 493, "y": 697 },
        "rate4": { "x": 530, "y": 697 },
        "rateRegular": { "x": 315, "y": 682 },
        "rateUrgent": { "x": 421, "y": 681 },
        "fullName": { "x": 91, "y": 639 },
        "email": { "x": 385, "y": 640 },
        "phone": { "x": 91, "y": 620 },
        "ccEmail": { "x": 400, "y": 620 },
        "advisor": { "x": 91, "y": 601 },
        "statusUndergrad": { "x": 92, "y": 590 },
        "statusMaster": { "x": 180, "y": 590 },
        "statusLecturer": { "x": 268, "y": 590 },
        "researchGrant": { "x": 395, "y": 583 },
        "receiptName": { "x": 120, "y": 547 },
        "receiptTaxId": { "x": 120, "y": 528 },
        "receiptAddress": { "x": 120, "y": 510 },
        "reportSame": { "x": 135, "y": 497 },
        "reportName": { "x": 120, "y": 473 },
        "reportAddress": { "x": 120, "y": 453 },
        "shippingSame": { "x": 135, "y": 443 },
        "shippingName": { "x": 120, "y": 417 },
        "shippingAddress": { "x": 120, "y": 398 },
        "reportLanguage": { "x": 284, "y": 372 },
        "formatCertified": { "x": 454, "y": 380 },
        "formatUncertified": { "x": 503, "y": 380 },
        "docSelf": { "x": 227, "y": 357 },
        "docPost": { "x": 298, "y": 357 },
        "ftirWavelengthChk": { "x": 45, "y": 320 },
        "ftirWavelengthText": { "x": 155, "y": 320 },
        "ftirUatrUnid": { "x": 242, "y": 320 },
        "ftirUatrId": { "x": 412, "y": 320 },
        "sampleCount": { "x": 160, "y": 278 },
        "storageRoom": { "x": 410, "y": 278 },
        "storageCool": { "x": 470, "y": 278 },
        "storageDesic": { "x": 505, "y": 278 },
        "dispReturn": { "x": 148, "y": 260 },
        "dispNoReturn": { "x": 190, "y": 260 },
        "hazFlammable": { "x": 410, "y": 260 },
        "otherDetail": { "x": 155, "y": 238 },
        "hazOdor": { "x": 458, "y": 260 },
        "hazOther": { "x": 498, "y": 260 },
        "p1TableStart": { "x": 30, "y": 154 },
        "p1ColNameX": 53,
        "p1ColStorageX": 228,
        "p1RowHeight": 18.5,
        "signNameP1": { "x": 80, "y": 62 },
        "signDateP1": { "x": 100, "y": 45 },
        "staffNameP1": { "x": 390, "y": 62 },
        "staffDateP1": { "x": 405, "y": 45 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 711 },
        "p2Rate1": { "x": 425, "y": 697 },
        "p2Rate2": { "x": 461, "y": 697 },
        "p2Rate3": { "x": 497, "y": 697 },
        "p2Rate4": { "x": 532, "y": 697 },
        "p2RateRegular": { "x": 304, "y": 683 },
        "p2RateUrgent": { "x": 424, "y": 683 },
        "p2TableStart": { "x": 27, "y": 576 },
        "p2ColNameX": 50,
        "p2ColStorageX": 225,
        "p2RowHeight": 18.5,
        "signNameP2": { "x": 78, "y": 78 },
        "signDateP2": { "x": 105, "y": 60 },
        "staffNameP2": { "x": 390, "y": 78 },
        "staffDateP2": { "x": 404, "y": 60 }
    },
    "02-FTIR": {
        "jobCode": { "x": 420, "y": 726 },
        "date": { "x": 420, "y": 710 },
        "rate1": { "x": 422, "y": 696 },
        "rate2": { "x": 457, "y": 696 },
        "rate3": { "x": 493, "y": 696 },
        "rate4": { "x": 528, "y": 696 },
        "rateRegular": { "x": 315, "y": 683 },
        "rateUrgent": { "x": 421, "y": 683 },
        "fullName": { "x": 91, "y": 642 },
        "email": { "x": 410, "y": 642 },
        "phone": { "x": 90, "y": 622 },
        "ccEmail": { "x": 410, "y": 622 },
        "organization": { "x": 90, "y": 604 },
        "receiptName": { "x": 120, "y": 570 },
        "receiptTaxId": { "x": 120, "y": 550 },
        "receiptAddress": { "x": 120, "y": 531 },
        "reportSame": { "x": 140, "y": 516 },
        "reportName": { "x": 120, "y": 495 },
        "reportAddress": { "x": 120, "y": 476 },
        "shippingSame": { "x": 140, "y": 460 },
        "shippingName": { "x": 120, "y": 441 },
        "shippingAddress": { "x": 120, "y": 421 },
        "reportLanguage": { "x": 288, "y": 397 },
        "formatCertified": { "x": 453, "y": 397 },
        "formatUncertified": { "x": 503, "y": 397 },
        "docSelf": { "x": 225, "y": 371 },
        "docPost": { "x": 297, "y": 371 },
        "ftirWavelengthChk": { "x": 140, "y": 353 },
        "ftirWavelengthText": { "x": 160, "y": 338 },
        "ftirUatrUnid": { "x": 242, "y": 335 },
        "ftirUatrId": { "x": 405, "y": 335 },
        "sampleCount": { "x": 160, "y": 298 },
        "storageRoom": { "x": 403, "y": 299 },
        "storageCool": { "x": 461, "y": 299 },
        "storageDesic": { "x": 498, "y": 299 },
        "dispReturn": { "x": 148, "y": 281 },
        "dispNoReturn": { "x": 190, "y": 281 },
        "hazFlammable": { "x": 405, "y": 281 },
        "otherDetail": { "x": 150, "y": 260 },
        "hazOdor": { "x": 450, "y": 281 },
        "hazOther": { "x": 485, "y": 281 },
        "p1TableStart": { "x": 30, "y": 167 },
        "p1ColNameX": 53,
        "p1ColStorageX": 228,
        "p1RowHeight": 18.5,
        "signNameP1": { "x": 85, "y": 75 },
        "signDateP1": { "x": 100, "y": 58 },
        "staffNameP1": { "x": 390, "y": 75 },
        "staffDateP1": { "x": 400, "y": 58 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 710 },
        "p2Rate1": { "x": 425, "y": 696 },
        "p2Rate2": { "x": 461, "y": 696 },
        "p2Rate3": { "x": 497, "y": 696 },
        "p2Rate4": { "x": 533, "y": 696 },
        "p2RateRegular": { "x": 304, "y": 682 },
        "p2RateUrgent": { "x": 425, "y": 682 },
        "p2TableStart": { "x": 30, "y": 576 },
        "p2ColNameX": 53,
        "p2ColStorageX": 228,
        "p2RowHeight": 18.5,
        "signNameP2": { "x": 77, "y": 82 },
        "signDateP2": { "x": 100, "y": 62 },
        "staffNameP2": { "x": 390, "y": 83 },
        "staffDateP2": { "x": 400, "y": 62 }
    },
    "01-TGA": {
        "jobCode": { "x": 420, "y": 726 },
        "date": { "x": 420, "y": 710 },
        "rate1": { "x": 421, "y": 697 },
        "rate2": { "x": 457, "y": 697 },
        "rate3": { "x": 493, "y": 697 },
        "rate4": { "x": 530, "y": 697 },
        "rateRegular": { "x": 301, "y": 683 },
        "rateUrgent": { "x": 422, "y": 683 },
        "fullName": { "x": 91, "y": 639 },
        "email": { "x": 385, "y": 640 },
        "phone": { "x": 91, "y": 620 },
        "ccEmail": { "x": 400, "y": 620 },
        "advisor": { "x": 91, "y": 601 },
        "statusUndergrad": { "x": 92, "y": 590 },
        "statusMaster": { "x": 180, "y": 590 },
        "statusLecturer": { "x": 268, "y": 590 },
        "researchGrant": { "x": 395, "y": 583 },
        "receiptName": { "x": 120, "y": 547 },
        "receiptTaxId": { "x": 120, "y": 528 },
        "receiptAddress": { "x": 120, "y": 510 },
        "reportSame": { "x": 135, "y": 497 },
        "reportName": { "x": 120, "y": 473 },
        "reportAddress": { "x": 120, "y": 453 },
        "shippingSame": { "x": 135, "y": 443 },
        "shippingName": { "x": 120, "y": 417 },
        "shippingAddress": { "x": 120, "y": 398 },
        "reportLanguage": { "x": 284, "y": 372 },
        "formatCertified": { "x": 454, "y": 380 },
        "formatUncertified": { "x": 503, "y": 380 },
        "docSelf": { "x": 226, "y": 357 },
        "docPost": { "x": 297, "y": 357 },
        "tgaDsc": { "x": 212, "y": 338 },
        "tgaOnly": { "x": 278, "y": 338 },
        "dscOnly": { "x": 326, "y": 338 },
        "tgaProximate": { "x": 375, "y": 338 },
        "condition": { "x": 145, "y": 315 },
        "sampleCount": { "x": 155, "y": 278 },
        "storageRoom": { "x": 405, "y": 278 },
        "storageCool": { "x": 462, "y": 278 },
        "storageDesic": { "x": 499, "y": 278 },
        "dispReturn": { "x": 148, "y": 260 },
        "dispNoReturn": { "x": 190, "y": 260 },
        "hazFlammable": { "x": 405, "y": 260 },
        "otherDetail": { "x": 160, "y": 239 },
        "hazOdor": { "x": 450, "y": 260 },
        "hazOther": { "x": 485, "y": 260 },
        "p1TableStart": { "x": 30, "y": 155 },
        "p1ColNameX": 53,
        "p1ColStorageX": 228,
        "p1RowHeight": 18.5,
        "signNameP1": { "x": 77, "y": 62 },
        "signDateP1": { "x": 100, "y": 44 },
        "staffNameP1": { "x": 387, "y": 62 },
        "staffDateP1": { "x": 400, "y": 44 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 711 },
        "p2Rate1": { "x": 424, "y": 697 },
        "p2Rate2": { "x": 461, "y": 697 },
        "p2Rate3": { "x": 497, "y": 697 },
        "p2Rate4": { "x": 532, "y": 697 },
        "p2RateRegular": { "x": 304, "y": 683 },
        "p2RateUrgent": { "x": 424, "y": 683 },
        "p2TableStart": { "x": 27, "y": 576 },
        "p2ColNameX": 50,
        "p2ColStorageX": 225,
        "p2RowHeight": 18.5,
        "signNameP2": { "x": 78, "y": 78 },
        "signDateP2": { "x": 105, "y": 60 },
        "staffNameP2": { "x": 390, "y": 78 },
        "staffDateP2": { "x": 404, "y": 60 }
    },
    "02-TGA": {
        "jobCode": { "x": 420, "y": 726 },
        "date": { "x": 420, "y": 710 },
        "rate1": { "x": 422, "y": 696 },
        "rate2": { "x": 457, "y": 696 },
        "rate3": { "x": 493, "y": 696 },
        "rate4": { "x": 528, "y": 696 },
        "rateRegular": { "x": 301, "y": 683 },
        "rateUrgent": { "x": 421, "y": 683 },
        "fullName": { "x": 91, "y": 642 },
        "email": { "x": 410, "y": 642 },
        "phone": { "x": 90, "y": 622 },
        "ccEmail": { "x": 410, "y": 622 },
        "organization": { "x": 90, "y": 604 },
        "receiptName": { "x": 120, "y": 570 },
        "receiptTaxId": { "x": 120, "y": 550 },
        "receiptAddress": { "x": 120, "y": 531 },
        "reportSame": { "x": 134, "y": 516 },
        "reportName": { "x": 120, "y": 495 },
        "reportAddress": { "x": 120, "y": 476 },
        "shippingSame": { "x": 134, "y": 460 },
        "shippingName": { "x": 120, "y": 441 },
        "shippingAddress": { "x": 120, "y": 421 },
        "reportLanguage": { "x": 288, "y": 397 },
        "formatCertified": { "x": 453, "y": 397 },
        "formatUncertified": { "x": 503, "y": 397 },
        "docSelf": { "x": 227, "y": 375 },
        "docPost": { "x": 297, "y": 375 },
        "tgaDsc": { "x": 212, "y": 357 },
        "tgaOnly": { "x": 278, "y": 357 },
        "dscOnly": { "x": 327, "y": 357 },
        "tgaProximate": { "x": 375, "y": 357 },
        "condition": { "x": 145, "y": 335 },
        "sampleCount": { "x": 155, "y": 295 },
        "storageRoom": { "x": 404, "y": 298 },
        "storageCool": { "x": 462, "y": 298 },
        "storageDesic": { "x": 498, "y": 298 },
        "dispReturn": { "x": 148, "y": 278 },
        "dispNoReturn": { "x": 190, "y": 278 },
        "hazFlammable": { "x": 404, "y": 278 },
        "otherDetail": { "x": 155, "y": 258 },
        "hazOdor": { "x": 450, "y": 278 },
        "hazOther": { "x": 484, "y": 278 },
        "p1TableStart": { "x": 30, "y": 173 },
        "p1ColNameX": 53,
        "p1ColStorageX": 228,
        "p1RowHeight": 18.5,
        "signNameP1": { "x": 80, "y": 78 },
        "signDateP1": { "x": 100, "y": 58 },
        "staffNameP1": { "x": 390, "y": 78 },
        "staffDateP1": { "x": 410, "y": 58 },
        "p2JobCode": { "x": 420, "y": 725 },
        "p2Date": { "x": 420, "y": 710 },
        "p2Rate1": { "x": 425, "y": 696 },
        "p2Rate2": { "x": 461, "y": 696 },
        "p2Rate3": { "x": 497, "y": 696 },
        "p2Rate4": { "x": 533, "y": 696 },
        "p2RateRegular": { "x": 304, "y": 682 },
        "p2RateUrgent": { "x": 425, "y": 682 },
        "p2TableStart": { "x": 30, "y": 576 },
        "p2ColNameX": 53,
        "p2ColStorageX": 228,
        "p2RowHeight": 18.5,
        "signNameP2": { "x": 77, "y": 82 },
        "signDateP2": { "x": 100, "y": 62 },
        "staffNameP2": { "x": 390, "y": 83 },
        "staffDateP2": { "x": 400, "y": 62 }
    },

    // ========================================================================
    // 5. แบบฟอร์มแจ้งค่าบริการ (forms/form-service-fee.pdf)
    // ========================================================================
    "SERVICE-FEE": {
        "jobCode": { "x": 430, "y": 745 },
        "date": { "x": 430, "y": 730 },
        "rateRegular": { "x": 312, "y": 717 },
        "rateUrgent": { "x": 432, "y": 717 },
        "language": { "x": 160, "y": 664 },
        "customerName": { "x": 240, "y": 650 },
        "address": { "x": 120, "y": 635 },
        "taxId": { "x": 200, "y": 619 },
        "phone": { "x": 170, "y": 605 },
        "email": { "x": 120, "y": 590 },
        "ccEmail": { "x": 380, "y": 590 },
        "rate1": { "x": 120, "y": 520 },
        "rate2": { "x": 175, "y": 520 },
        "rate3": { "x": 233, "y": 520 },
        "rate4": { "x": 290, "y": 520 },
        "s2Urgent": { "x": 345, "y": 520 },
        "s2OutOfHours": { "x": 411, "y": 520 },
        "s2OtherChk": { "x": 488, "y": 520 },
        "s2OtherText": { "x": 521, "y": 520 },
        "eqTga": { "x": 197, "y": 499 },
        "eqFtir": { "x": 260, "y": 499 },
        "eqChns": { "x": 325, "y": 499 },
        "eqBet": { "x": 382, "y": 499 },
        "tableStartY": 457,
        "rowHeight": 29,
        "colOrderX": 50,
        "colItemX": 76,
        "colItemWidth": 227,
        "colQtyX": 312,
        "colUnitPriceX": 383,
        "colAmountX": 454,
        "colNoteX": 507,
        "colNoteWidth": 56,
        "subtotal": { "x": 450, "y": 282 },
        "discount": { "x": 468, "y": 268 },
        "grandTotal": { "x": 450, "y": 253 },
        "testerName": { "x": 94, "y": 217 },
        "testerDate": { "x": 100, "y": 203 },
        "viceHeadSignImg": { "x": 370, "y": 225 },
        "viceHeadDate": { "x": 380, "y": 202 },
        // ส่วนที่ 3: เจ้าหน้าที่การเงิน
        "invoiceNo": { "x": 170, "y": 172 },
        "s3InvoiceDate": { "x": 395, "y": 172 },
        "s3TransferBank": { "x": 303, "y": 159 },
        "s3TransferDate": { "x": 500, "y": 157 },
        "s3ReceiptNo": { "x": 335, "y": 104 },
        "s3ReceiptDate": { "x": 490, "y": 104 },
        "s3FinanceSignImg": { "x": 400, "y": 78 },
        "s3FinanceDate": { "x": 420, "y": 47 }
    },

    // ========================================================================
    // 6. ใบแจ้งค่าทดสอบ (forms/form-test-fee-notice.pdf)
    // ========================================================================
    "TEST-FEE-NOTICE": {
        "dearJobCode": { "x": 90, "y": 764 },
        "reqJobCode": { "x": 230, "y": 656 },
        "amountBaht": { "x": 320, "y": 657 },
        "receiptBlockStart": { "x": 122, "y": 410 },
        "reportBlockStart": { "x": 127, "y": 265 },
        "lineHeight": 19
    },

    // ========================================================================
    // 7. ใบแจ้งหนี้ (forms/form-invoice.pdf) — แยกคอลัมน์ จำนวน (colQtyX) และ หน่วย (colUnitX)
    // ========================================================================
    "INVOICE": {
        "invoiceDate": { "x": 375, "y": 658 },
        "jobCode": { "x": 410, "y": 640 },
        "quoteNo": { "x": 430, "y": 622 },
        "customerName": { "x": 120, "y": 604 },
        "customerNameWidth": 340,
        "address": { "x": 120, "y": 568 },
        "addressWidth": 340,
        "taxId": { "x": 190, "y": 551 },
        "phone": { "x": 120, "y": 532 },
        "email": { "x": 315, "y": 535 },
        "ccEmail": { "x": 135, "y": 514 },
        "tableStartY": 454,
        "rowHeight": 35,
        "colOrderX": 96,
        "colItemX": 119,
        "colItemWidth": 135,
        "colQtyX": 270,
        "colUnitX": 308,
        "colUnitPriceX": 361,
        "colAmountX": 430,
        "subtotal": { "x": 430, "y": 312 },
        "discount": { "x": 460, "y": 295 },
        "grandTotal": { "x": 430, "y": 277 },
        "bahtText": { "x": 160, "y": 242 },
        "financeSignImg": { "x": 280, "y": 118 }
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

// แยกจำนวนและหน่วยออกจากข้อความ (เช่น "15 ตัวอย่าง" -> { qty: "15", unit: "ตัวอย่าง" })
function splitQtyAndUnit(rawQty) {
    const str = String(rawQty ?? '').trim();
    if (!str) return { qty: '', unit: '' };
    const match = str.match(/^([\d.,]+)\s*(.*)$/);
    if (match) {
        return { qty: match[1].trim(), unit: match[2].trim() };
    }
    return { qty: str, unit: '' };
}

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

function wrapTextByWidth(text, font, fontSize, maxWidth = 180) {
    const raw = String(text ?? '').trim();
    if (!raw) return [];
    const safeMaxW = Math.max(30, Number(maxWidth) || 180);
    const lines = [];

    const segmenter = (typeof Intl !== 'undefined' && Intl.Segmenter)
        ? new Intl.Segmenter('th', { granularity: 'word' })
        : null;

    raw.split(/\r?\n/).forEach(paragraph => {
        const trimmed = paragraph.trim();
        if (!trimmed) return;

        const tokens = segmenter
            ? Array.from(segmenter.segment(trimmed)).map(s => s.segment)
            : trimmed.split(/(\s+)/);

        let currentLine = '';
        tokens.forEach(token => {
            const candidate = currentLine + token;
            if (font.widthOfTextAtSize(candidate, fontSize) <= safeMaxW) {
                currentLine = candidate;
            } else {
                if (currentLine.trim()) {
                    lines.push(currentLine.trim());
                }
                if (font.widthOfTextAtSize(token.trim(), fontSize) > safeMaxW) {
                    const clusters = token.trim().match(/[\u0E00-\u0E7F][\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]*|./g) || [token.trim()];
                    let chunk = '';
                    clusters.forEach(ch => {
                        if (font.widthOfTextAtSize(chunk + ch, fontSize) <= safeMaxW) {
                            chunk += ch;
                        } else {
                            if (chunk) lines.push(chunk);
                            chunk = ch;
                        }
                    });
                    currentLine = chunk;
                } else {
                    currentLine = token.replace(/^\s+/, '');
                }
            }
        });
        if (currentLine.trim()) {
            lines.push(currentLine.trim());
        }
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
            const colNameX1 = L.p1ColNameX ?? (baseX1 + 23);
            const colStorageX1 = L.p1ColStorageX ?? (baseX1 + 198);
            samples.slice(0, p1RowCount).forEach((s, idx) => {
                const y = L.p1TableStart.y - (idx * (L.p1RowHeight || 18.5));
                draw(page1, s.index, { x: baseX1, y }, 9.5);
                draw(page1, s.name, { x: colNameX1, y }, 9.5);
                draw(page1, s.storage, { x: colStorageX1, y }, 8.5);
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
            const baseX2 = L.p2TableStart ? L.p2TableStart.x : 27;
            const startY2 = L.p2TableStart ? L.p2TableStart.y : 576;
            const colNameX2 = L.p2ColNameX ?? (baseX2 + 23);
            const colStorageX2 = L.p2ColStorageX ?? (baseX2 + 198);
            p2Samples.slice(0, 21).forEach((s, idx) => {
                const y = startY2 - (idx * L.p2RowHeight);
                draw(page2, s.index, { x: baseX2, y }, 9.5);
                draw(page2, s.name, { x: colNameX2, y }, 9.5);
                draw(page2, s.storage, { x: colStorageX2, y }, 8.5);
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
//    - รองรับ returnBytesOnly = true เพื่อสร้างส่งแนบอีเมลรองหัวหน้าภาคฯ (ข้อ 2)
//    - เติมเลขที่ใบเสร็จ วันที่ใบเสร็จ และลายเซ็นเจ้าหน้าที่ธุรการ ส่วนที่ 3 (ข้อ 7)
// ============================================================================
async function generateServiceFeePdf(rec, returnBytesOnly = false) {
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

        if (DEBUG_GRID && !returnBytesOnly) drawDebugGrid(page, thaiFont, rgb);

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

        mark(inst === 'BET', L.eqBet);
        mark(inst === 'TGA', L.eqTga);
        mark(inst === 'FTIR', L.eqFtir);
        mark(inst === 'CHNS', L.eqChns);

        const items = Array.isArray(fee.items) ? fee.items : [];
        const startY = L.tableStartY ?? 457;
        const rowH = L.rowHeight ?? 29;
        const colOrderX = L.colOrderX ?? 50;
        const colItemX = L.colItemX ?? 76;
        const colItemW = L.colItemWidth ?? 227;
        const colQtyX = L.colQtyX ?? 312;
        const colUnitPriceX = L.colUnitPriceX ?? 383;
        const colAmountX = L.colAmountX ?? 454;
        const colNoteX = L.colNoteX ?? 507;
        const colNoteW = L.colNoteWidth ?? 56;

        items.slice(0, 5).forEach((it, idx) => {
            const y = startY - (idx * rowH);
            draw(idx + 1, { x: colOrderX, y }, 9.5);

            const itemLines = wrapTextByWidth(it.name, thaiFont, 13, colItemW).slice(0, 2);
            itemLines.forEach((line, lIdx) => {
                draw(line, { x: colItemX, y: y - (lIdx * 12) }, 9);
            });

            draw(it.qty, { x: colQtyX, y }, 9.5);
            draw(formatMoney2Dec(it.unitPrice), { x: colUnitPriceX, y }, 9.5);
            draw(formatMoney2Dec(it.amount), { x: colAmountX, y }, 9.5);

            const noteLines = wrapTextByWidth(it.note, thaiFont, 12.5, colNoteW).slice(0, 2);
            noteLines.forEach((line, nIdx) => {
                draw(line, { x: colNoteX, y: y - (nIdx * 11.5) }, 8.5);
            });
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

        // ลายเซ็นรองหัวหน้าภาควิชาฯ (เมื่ออนุมัติแล้ว)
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
                if (!returnBytesOnly) showToast(`ไม่สามารถฝังรูปลายเซ็นได้: ${sigErr.message}`, 'error');
            }
            const approvedDateOnly = formatThaiDateOnly(fee.approvedAt || quoteDate);
            draw(approvedDateOnly, L.viceHeadDate, 9.5);
        }

        draw(`IV-${rec.jobCode}`, L.invoiceNo, 10.5);

        // ส่วนที่ 3: ข้อมูลการชำระเงิน (เมื่อชำระเงินเรียบร้อย ขั้นที่ 6 ขึ้นไป)
        if (Number(rec.statusStep) >= 6 || rec.paymentVerifyStatus === 'VERIFIED') {
            const invDate = formatTransferDateForForm(rec.invoicedAt || fee.quoteDate || rec.createdAt);
            const transDate = formatTransferDateForForm(rec.paymentTransferDate || rec.invoicedAt || quoteDate);
            draw(invDate, L.s3InvoiceDate, 10);
            mark(true, L.s3TransferBank);
            draw(transDate, L.s3TransferDate, 10);
        }

        // ส่วนที่ 3 (ข้อ 7): ข้อมูลใบเสร็จรับเงินและลายเซ็นเจ้าหน้าที่ธุรการ/การเงิน
        if (rec.receiptNumber || rec.receiptDate || Number(rec.statusStep) >= 9) {
            const rcDateFormatted = formatTransferDateForForm(rec.receiptDate);
            draw(rec.receiptNumber, L.s3ReceiptNo, 10);
            draw(rcDateFormatted, L.s3ReceiptDate, 10);
            draw(rcDateFormatted, L.s3FinanceDate, 9.5);

            try {
                if (!cachedFinanceSignBytes) {
                    const finRes = await fetch(FINANCE_SIGN_URL);
                    if (finRes.ok) cachedFinanceSignBytes = await finRes.arrayBuffer();
                }
                if (cachedFinanceSignBytes && L.s3FinanceSignImg) {
                    const header = new Uint8Array(cachedFinanceSignBytes.slice(0, 4));
                    const isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4E && header[3] === 0x47;
                    const finImg = isPng
                        ? await pdfDoc.embedPng(cachedFinanceSignBytes)
                        : await pdfDoc.embedJpg(cachedFinanceSignBytes);

                    page.drawImage(finImg, {
                        x: L.s3FinanceSignImg.x,
                        y: L.s3FinanceSignImg.y,
                        width: 85,
                        height: 30
                    });
                }
            } catch (finErr) {
                console.warn('Finance signature load skipped:', finErr);
            }
        }

        const pdfBytes = await pdfDoc.save();
        if (returnBytesOnly) return pdfBytes;

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        triggerFileDownload(url, `ServiceFee_${rec.jobCode}.pdf`);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast(`ดาวน์โหลดแบบฟอร์มแจ้งค่าบริการ (${rec.jobCode}) เรียบร้อยแล้ว`, 'success');

    } catch (err) {
        console.error('Service Fee PDF error:', err);
        if (returnBytesOnly) throw err;
        showToast(err.message || 'ไม่สามารถสร้างแบบฟอร์มแจ้งค่าบริการ PDF ได้', 'error');
    }
}

// ============================================================================
// 3. สร้าง PDF ใบแจ้งค่าทดสอบ (forms/form-test-fee-notice.pdf)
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

    const receiptLines = [
        ...wrapTextByWidth(rec.receipt?.name || rec.fullName, thaiFont, 14.5, 420),
        ...wrapTextByWidth(rec.receipt?.address || '', thaiFont, 14.5, 420),
        rec.receipt?.taxId ? `เลขประจำตัวผู้เสียภาษี ${rec.receipt.taxId}` : ''
    ].filter(Boolean);

    receiptLines.slice(0, 4).forEach((line, idx) => {
        draw(line, { x: L.receiptBlockStart.x, y: L.receiptBlockStart.y - (idx * L.lineHeight) }, 10.5);
    });

    const reportLines = [
        ...wrapTextByWidth(rec.report?.name || rec.fullName, thaiFont, 14.5, 420),
        ...wrapTextByWidth(rec.report?.address || '', thaiFont, 14.5, 420),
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
// 4. สร้าง PDF ใบแจ้งหนี้ (forms/form-invoice.pdf) พร้อมแยกคอลัมน์ จำนวน และ หน่วย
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

    draw(formatThaiFullDate(new Date()), L.invoiceDate, 10);
    draw(formatJobCodeWithHyphen(rec.jobCode), L.jobCode, 10);
    draw(`IV-${rec.jobCode}`, L.quoteNo, 10);

    const custW = L.customerNameWidth ?? 340;
    const addrW = L.addressWidth ?? 340;
    wrapTextByWidth(rec.receipt?.name || rec.fullName, thaiFont, 14, custW).slice(0, 2).forEach((line, idx) => {
        draw(line, { x: L.customerName.x, y: L.customerName.y - (idx * 16) }, 10);
    });
    wrapTextByWidth(rec.receipt?.address || '', thaiFont, 13.5, addrW).slice(0, 2).forEach((line, idx) => {
        draw(line, { x: L.address.x, y: L.address.y - (idx * 16) }, 9.5);
    });
    draw(rec.receipt?.taxId, L.taxId, 10);
    draw(rec.phone, L.phone, 10);
    draw(rec.email, L.email, 9.5);

    if (L.ccEmail) {
        page.drawRectangle({ x: L.ccEmail.x - 2, y: L.ccEmail.y - 2, width: 170, height: 15, color: white });
        draw(rec.ccEmail, L.ccEmail, 9.5);
    }

    const startY = L.tableStartY ?? 454;
    const rowH = L.rowHeight ?? 35;
    const colOrderX = L.colOrderX ?? 96;
    const colItemX = L.colItemX ?? 119;
    const colItemW = L.colItemWidth ?? 135;
    const colQtyX = L.colQtyX ?? 270;
    const colUnitX = L.colUnitX ?? 308;
    const colUnitPriceX = L.colUnitPriceX ?? 361;
    const colAmountX = L.colAmountX ?? 430;

    (fee.items || []).slice(0, 5).forEach((it, idx) => {
        const y = startY - (idx * rowH);
        draw(idx + 1, { x: colOrderX, y }, 9.5);

        const itemLines = wrapTextByWidth(it.name, thaiFont, 13, colItemW).slice(0, 2);
        itemLines.forEach((line, lIdx) => {
            draw(line, { x: colItemX, y: y - (lIdx * 12) }, 9);
        });

        const { qty, unit } = splitQtyAndUnit(it.qty);
        draw(qty, { x: colQtyX, y }, 9.5);
        draw(unit, { x: colUnitX, y }, 9.5);
        draw(formatMoney2Dec(it.unitPrice), { x: colUnitPriceX, y }, 9.5);
        draw(formatMoney2Dec(it.amount), { x: colAmountX, y }, 9.5);
    });

    draw(formatMoney2Dec(fee.subtotal), L.subtotal, 10);
    draw(fee.discount ? formatMoney2Dec(fee.discount) : '-', L.discount, 10);
    draw(formatMoney2Dec(fee.grandTotal), L.grandTotal, 10.5);
    draw(numberToThaiBahtText(fee.grandTotal), L.bahtText, 10);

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
    if (typeof XLSX !== 'undefined') {
        const wsData = [
            ["ใบแจ้งหนี้ / INVOICE", "", "", ""],
            ["รหัสงาน:", rec.jobCode, "วันที่:", rec.createdAt || ''],
            ["ลูกค้า:", rec.fullName, "หน่วยงาน:", rec.organization || ''],
            ["", "", "", ""],
            ["รายการ", "จำนวน", "ราคา/หน่วย", "ราคารวม"]
        ];
        if (rec.serviceFee && Array.isArray(rec.serviceFee.items)) {
            rec.serviceFee.items.forEach(it => {
                wsData.push([it.name || '', it.qty || 1, it.unitPrice || 0, it.total || 0]);
            });
            wsData.push(["", "", "รวมทั้งสิ้น", rec.serviceFee.grandTotal || 0]);
        }
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(wsData);
        XLSX.utils.book_append_sheet(wb, ws, "Invoice");
        XLSX.writeFile(wb, `ใบแจ้งหนี้_${rec.jobCode}.xlsx`);
    }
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
