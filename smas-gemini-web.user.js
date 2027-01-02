// ==UserScript==
// @name         AI SMAS Tự Động - VTSMAS (dùng Gemini web)
// @namespace    smas-ai-tran-trong-kim
// @version      5.6.1
// @description  Viết nhận xét SMAS bằng Gemini (tài khoản web, không cần API key): tự gửi, tự đọc, tự ghi vào VTSMAS, tự đóng Gemini
// @author       Trần Trọng Kim
// @icon         https://raw.githubusercontent.com/kim8592/smas-gemini-web/main/logo.png
// @homepageURL  https://github.com/kim8592/smas-gemini-web
// @supportURL   https://github.com/kim8592/smas-gemini-web/issues
// @updateURL    https://raw.githubusercontent.com/kim8592/smas-gemini-web/main/smas-gemini-web.user.js
// @downloadURL  https://raw.githubusercontent.com/kim8592/smas-gemini-web/main/smas-gemini-web.user.js
// @match        https://*.vtsmas.vn/*
// @match        http://*.vtsmas.vn/*
// @match        https://gemini.google.com/*
// @run-at       document-end
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_addValueChangeListener
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        window.close
// @connect      raw.githubusercontent.com
// @connect      script.google.com
// @connect      script.googleusercontent.com
// ==/UserScript==

(function () {
'use strict';
/* ==========================================================
   DANH MỤC BÀI HỌC - SÁCH "KẾT NỐI TRI THỨC VỚI CUỘC SỐNG"
   Đủ các môn: Toán, Tiếng Việt, TNXH, Đạo đức, GDTC, Âm nhạc, Mĩ thuật, HĐTN, Khoa học, LS-ĐL, Tin học, Công nghệ
   (theo phân phối chương trình; đã bỏ các bài Luyện tập, Kiểm tra - đánh giá).
   Thầy/cô có thể sửa tên bài, thêm/bớt bài ngay tại đây.
   Cấu trúc: lessons[lớp] = [ { group: "Tên chủ đề/phần", items: ["Bài..."] } ]
   ========================================================== */
const CURRICULUM = {
    "Tin học": {
        focus: "sử dụng máy tính và thiết bị số đúng cách, thao tác với chuột/bàn phím, tìm kiếm - lưu trữ thông tin, an toàn khi dùng Internet, sử dụng phần mềm (trình chiếu, soạn thảo, đồ họa, lập trình trực quan tùy lớp), tư duy giải quyết vấn đề",
        lessons: {
            "3": [
                { group: "Chủ đề 1: Máy tính và em", items: [
                    "Bài 1: Thông tin và quyết định",
                    "Bài 2: Xử lí thông tin",
                    "Bài 3: Máy tính và em",
                    "Bài 4: Làm việc với máy tính",
                    "Bài 5: Sử dụng bàn phím"
                ]},
                { group: "Chủ đề 2: Mạng máy tính và Internet", items: [
                    "Bài 6: Khám phá thông tin trên Internet"
                ]},
                { group: "Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", items: [
                    "Bài 7: Sắp xếp để dễ tìm",
                    "Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính",
                    "Bài 9: Thực hành với tệp và thư mục trong máy tính"
                ]},
                { group: "Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số", items: [
                    "Bài 10: Bảo vệ thông tin khi dùng máy tính"
                ]},
                { group: "Chủ đề 5: Tin học ứng dụng", items: [
                    "Bài 11: Bài trình chiếu của em",
                    "Bài 12: Tìm hiểu về thế giới tự nhiên",
                    "Bài 13: Luyện tập sử dụng chuột"
                ]},
                { group: "Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính", items: [
                    "Bài 14: Em thực hiện công việc như thế nào",
                    "Bài 15: Công việc được thực hiện theo điều kiện",
                    "Bài 16: Công việc của em và sự trợ giúp của máy tính"
                ]}
            ],
            "4": [
                { group: "Chủ đề 1: Máy tính và em", items: [
                    "Bài 1: Phần cứng và phần mềm máy tính",
                    "Bài 2: Gõ bàn phím đúng cách"
                ]},
                { group: "Chủ đề 2: Mạng máy tính và Internet", items: [
                    "Bài 3: Thông tin trên trang web"
                ]},
                { group: "Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", items: [
                    "Bài 4: Tìm kiếm và trao đổi thông tin",
                    "Bài 5: Thao tác với tệp và thư mục"
                ]},
                { group: "Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số", items: [
                    "Bài 6: Sử dụng phần mềm khi được phép"
                ]},
                { group: "Chủ đề 5: Ứng dụng tin học", items: [
                    "Bài 7: Tạo bài trình chiếu",
                    "Bài 8: Định dạng văn bản trên trang chiếu",
                    "Bài 9: Hiệu ứng chuyển trang",
                    "Bài 10: Phần mềm soạn thảo văn bản",
                    "Bài 11: Chỉnh sửa văn bản",
                    "Bài 12A: Thực hành đa phương tiện",
                    "Bài 12B: Phần mềm luyện gõ bàn phím"
                ]},
                { group: "Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính", items: [
                    "Bài 13: Chơi với máy tính",
                    "Bài 14: Khám phá môi trường lập trình trực quan",
                    "Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng",
                    "Bài 16: Chương trình của em"
                ]}
            ],
            "5": [
                { group: "Chủ đề 1: Máy tính và em", items: [
                    "Bài 1: Em có thể làm gì với máy tính?"
                ]},
                { group: "Chủ đề 2: Mạng máy tính và Internet", items: [
                    "Bài 2: Tìm kiếm thông tin trên website"
                ]},
                { group: "Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", items: [
                    "Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề",
                    "Bài 4: Cây thư mục"
                ]},
                { group: "Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số", items: [
                    "Bài 5: Bản quyền nội dung thông tin"
                ]},
                { group: "Chủ đề 5: Ứng dụng tin học", items: [
                    "Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản",
                    "Bài 7: Thực hành soạn thảo văn bản",
                    "Bài 8A: Làm quen với phần mềm đồ họa",
                    "Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số",
                    "Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn",
                    "Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn"
                ]},
                { group: "Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính", items: [
                    "Bài 10: Cấu trúc tuần tự",
                    "Bài 11: Cấu trúc lặp",
                    "Bài 12: Thực hành sử dụng lệnh lặp",
                    "Bài 13: Cấu trúc rẽ nhánh",
                    "Bài 14: Sử dụng biến trong chương trình",
                    "Bài 15: Sử dụng biểu thức trong chương trình",
                    "Bài 16: Từ kịch bản đến chương trình"
                ]}
            ]
        }
    },
    "Công nghệ": {
        focus: "quan sát và nhận biết sản phẩm - vật liệu - dụng cụ, sử dụng sản phẩm công nghệ đúng cách và an toàn, thực hành làm sản phẩm thủ công kĩ thuật, trồng và chăm sóc hoa - cây cảnh (lớp 4), thiết kế và lắp ghép mô hình (lớp 4, 5)",
        lessons: {
            "3": [
                { group: "Phần 1: Công nghệ và đời sống", items: [
                    "Bài 1: Tự nhiên và công nghệ",
                    "Bài 2: Sử dụng đèn học",
                    "Bài 3: Sử dụng quạt điện",
                    "Bài 4: Sử dụng máy thu thanh",
                    "Bài 5: Sử dụng máy thu hình",
                    "Bài 6: An toàn với môi trường công nghệ trong gia đình"
                ]},
                { group: "Phần 2: Thủ công kĩ thuật", items: [
                    "Bài 7: Dụng cụ và vật liệu làm thủ công",
                    "Bài 8: Làm đồ dùng học tập",
                    "Bài 9: Làm biển báo giao thông",
                    "Bài 10: Làm đồ chơi"
                ]}
            ],
            "4": [
                { group: "Phần 1: Công nghệ và đời sống", items: [
                    "Bài 1: Lợi ích của hoa, cây cảnh đối với đời sống",
                    "Bài 2: Một số loại hoa, cây cảnh phổ biến",
                    "Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu",
                    "Bài 4: Gieo hạt hoa, cây cảnh trong chậu",
                    "Bài 5: Trồng hoa, cây cảnh trong chậu",
                    "Bài 6: Chăm sóc hoa, cây cảnh trong chậu"
                ]},
                { group: "Phần 2: Thủ công kĩ thuật", items: [
                    "Bài 7: Giới thiệu bộ lắp ghép mô hình kĩ thuật",
                    "Bài 8: Lắp ghép mô hình bập bênh",
                    "Bài 9: Lắp ghép mô hình rô-bốt",
                    "Bài 10: Đồ chơi dân gian",
                    "Bài 11: Làm đèn lồng",
                    "Bài 12: Làm chuồn chuồn thăng bằng"
                ]}
            ],
            "5": [
                { group: "Phần 1: Công nghệ và đời sống", items: [
                    "Bài 1: Vai trò của công nghệ",
                    "Bài 2: Nhà sáng chế",
                    "Bài 3: Tìm hiểu thiết kế",
                    "Bài 4: Thiết kế sản phẩm",
                    "Bài 5: Sử dụng điện thoại",
                    "Bài 6: Sử dụng tủ lạnh"
                ]},
                { group: "Phần 2: Thủ công kĩ thuật", items: [
                    "Bài 7: Lắp ráp mô hình xe điện chạy bằng pin",
                    "Bài 8: Mô hình máy phát điện gió",
                    "Bài 9: Mô hình điện mặt trời"
                ]}
            ]
        }
    },
    // Toán: danh sách chủ đề/bài theo sách Kết nối tri thức (lớp 1: theo phân phối chương trình, đã bỏ bài Luyện tập chung; lớp 2: theo phân phối chương trình, đã bỏ các bài Luyện tập chung)
    "Toán": {
        "lessons": {
            "1": [
                {
                    "group": "Chủ đề 1: Các số từ 0 đến 10",
                    "items": [
                        "Tiết học đầu tiên",
                        "Các số 0, 1, 2, 3, 4, 5",
                        "Các số 6, 7, 8, 9",
                        "Nhiều hơn, ít hơn, bằng nhau",
                        "So sánh số",
                        "Mấy và mấy"
                    ]
                },
                {
                    "group": "Chủ đề 2: Làm quen với một số hình phẳng",
                    "items": [
                        "Hình vuông, hình tròn, hình tam giác, hình chữ nhật",
                        "Thực hành lắp ghép xếp hình"
                    ]
                },
                {
                    "group": "Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10",
                    "items": [
                        "Phép cộng trong phạm vi 10",
                        "Phép trừ trong phạm vi 10",
                        "Bảng cộng, bảng trừ trong phạm vi 10"
                    ]
                },
                {
                    "group": "Chủ đề 4: Làm quen với một số hình khối",
                    "items": [
                        "Khối lập phương, khối hộp chữ nhật",
                        "Vị trí định hướng trong không gian"
                    ]
                },
                {
                    "group": "Chủ đề 5: Ôn tập học kì 1",
                    "items": [
                        "Ôn tập các số trong phạm vi 10",
                        "Ôn tập phép cộng, phép trừ trong phạm vi 10",
                        "Ôn tập hình học",
                        "Ôn tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 6: Các số đến 100",
                    "items": [
                        "Số có hai chữ số",
                        "So sánh số có hai chữ số",
                        "Bảng các số từ 1 đến 100"
                    ]
                },
                {
                    "group": "Chủ đề 7: Độ dài và đo độ dài",
                    "items": [
                        "Dài hơn, ngắn hơn",
                        "Đơn vị đo độ dài",
                        "Thực hành ước lượng và đo độ dài"
                    ]
                },
                {
                    "group": "Chủ đề 8: Phép cộng và phép trừ không nhớ (trong phạm vi 100)",
                    "items": [
                        "Phép cộng số có hai chữ số với số có một chữ số",
                        "Phép trừ số có hai chữ số cho số có một chữ số",
                        "Phép trừ số có hai chữ số cho số có hai chữ số"
                    ]
                },
                {
                    "group": "Chủ đề 9: Thời gian. Giờ và lịch",
                    "items": [
                        "Xem giờ đúng trên đồng hồ",
                        "Các ngày trong tuần",
                        "Thực hành xem lịch và giờ"
                    ]
                },
                {
                    "group": "Chủ đề 10: Ôn tập cuối năm",
                    "items": [
                        "Ôn tập các số và phép tính trong phạm vi 10",
                        "Ôn tập các số và phép tính trong phạm vi 100",
                        "Ôn tập hình học và đo lường",
                        "Ôn tập chung"
                    ]
                }
            ],
            "2": [
                {
                    "group": "Chủ đề 1: Ôn tập và bổ sung",
                    "items": [
                        "Bài 1: Ôn tập các số đến 100",
                        "Bài 2: Tia số. Số liền trước, số liền sau",
                        "Bài 3: Các thành phần của phép cộng, phép trừ",
                        "Bài 4: Hơn kém nhau bao nhiêu",
                        "Bài 5: Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100"
                    ]
                },
                {
                    "group": "Chủ đề 2: Phép cộng, phép trừ qua 10 trong phạm vi 20",
                    "items": [
                        "Bài 7: Phép cộng (qua 10) trong phạm vi 20",
                        "Bài 8: Bảng cộng (qua 10)",
                        "Bài 9: Bài toán về thêm, bớt một số đơn vị",
                        "Bài 11: Phép trừ (qua 10) trong phạm vi 20",
                        "Bài 12: Bảng trừ (qua 10)",
                        "Bài 13: Bài toán về nhiều hơn, ít hơn một số đơn vị"
                    ]
                },
                {
                    "group": "Chủ đề 3: Làm quen với khối lượng, dung tích",
                    "items": [
                        "Bài 15: Ki-lô-gam",
                        "Bài 16: Lít",
                        "Bài 17: Thực hành và trải nghiệm với các đơn vị ki-lô-gam, lít"
                    ]
                },
                {
                    "group": "Chủ đề 4: Phép cộng, phép trừ (có nhớ) trong phạm vi 100",
                    "items": [
                        "Bài 19: Phép cộng (có nhớ) số có hai chữ số với số có một chữ số",
                        "Bài 20: Phép cộng (có nhớ) số có hai chữ số với số có hai chữ số",
                        "Bài 22: Phép trừ (có nhớ) số có hai chữ số với số có một chữ số",
                        "Bài 23: Phép trừ (có nhớ) số có hai chữ số với số có hai chữ số"
                    ]
                },
                {
                    "group": "Chủ đề 5: Làm quen với hình phẳng",
                    "items": [
                        "Bài 25: Điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng",
                        "Bài 26: Đường gấp khúc. Hình tứ giác",
                        "Bài 27: Thực hành gấp, cắt, ghép, xếp hình. Vẽ đoạn thẳng"
                    ]
                },
                {
                    "group": "Chủ đề 6: Ngày - giờ, giờ - phút, ngày - tháng",
                    "items": [
                        "Bài 29: Ngày - giờ, giờ - phút",
                        "Bài 30: Ngày - tháng",
                        "Bài 31: Thực hành và trải nghiệm xem đồng hồ, xem lịch"
                    ]
                },
                {
                    "group": "Chủ đề 7: Ôn tập học kì I",
                    "items": [
                        "Bài 33: Ôn tập phép cộng, phép trừ trong phạm vi 20, 100",
                        "Bài 34: Ôn tập hình phẳng",
                        "Bài 35: Ôn tập đo lường",
                        "Bài 36: Ôn tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 8: Phép nhân, phép chia",
                    "items": [
                        "Bài 37: Phép nhân",
                        "Bài 38: Thừa số, tích",
                        "Bài 39: Bảng nhân 2",
                        "Bài 40: Bảng nhân 5",
                        "Bài 41: Phép chia",
                        "Bài 42: Số bị chia, số chia, thương",
                        "Bài 43: Bảng chia 2",
                        "Bài 44: Bảng chia 5"
                    ]
                },
                {
                    "group": "Chủ đề 9: Làm quen với hình khối",
                    "items": [
                        "Bài 46: Khối trụ, khối cầu"
                    ]
                },
                {
                    "group": "Chủ đề 10: Các số trong phạm vi 1 000",
                    "items": [
                        "Bài 48: Đơn vị, chục, trăm, nghìn",
                        "Bài 49: Các số tròn trăm, tròn chục",
                        "Bài 50: So sánh các số tròn trăm, tròn chục",
                        "Bài 51: Số có ba chữ số",
                        "Bài 52: Viết số thành tổng các trăm, chục, đơn vị",
                        "Bài 53: So sánh các số có ba chữ số"
                    ]
                },
                {
                    "group": "Chủ đề 11: Độ dài và đơn vị đo độ dài. Tiền Việt Nam",
                    "items": [
                        "Bài 55: Đề-xi-mét. Mét. Ki-lô-mét",
                        "Bài 56: Giới thiệu Tiền Việt Nam",
                        "Bài 57: Thực hành và trải nghiệm đo độ dài"
                    ]
                },
                {
                    "group": "Chủ đề 12: Phép cộng, phép trừ trong phạm vi 1 000",
                    "items": [
                        "Bài 59: Phép cộng (không nhớ) trong phạm vi 1 000",
                        "Bài 60: Phép cộng (có nhớ) trong phạm vi 1 000",
                        "Bài 61: Phép trừ (không nhớ) trong phạm vi 1 000",
                        "Bài 62: Phép trừ (có nhớ) trong phạm vi 1 000"
                    ]
                },
                {
                    "group": "Chủ đề 13: Làm quen với yếu tố thống kê, xác suất",
                    "items": [
                        "Bài 64: Thu thập, phân loại, kiểm đếm số liệu",
                        "Bài 65: Biểu đồ tranh",
                        "Bài 66: Chắc chắn, có thể, không thể",
                        "Bài 67: Thực hành và trải nghiệm thu thập, phân loại, kiểm đếm số liệu"
                    ]
                },
                {
                    "group": "Chủ đề 14: Ôn tập cuối năm",
                    "items": [
                        "Bài 68: Ôn tập các số trong phạm vi 1 000",
                        "Bài 69: Ôn tập phép cộng, phép trừ trong phạm vi 100",
                        "Bài 70: Ôn tập phép cộng, phép trừ trong phạm vi 1 000",
                        "Bài 71: Ôn tập phép nhân, phép chia",
                        "Bài 72: Ôn tập hình học",
                        "Bài 73: Ôn tập đo lường",
                        "Bài 74: Ôn tập kiểm đếm số liệu và lựa chọn khả năng",
                        "Bài 75: Ôn tập chung"
                    ]
                }
            ],
            "3": [
                {
                    "group": "Chủ đề 1: Ôn tập và bổ sung",
                    "items": [
                        "Bài 1: Ôn tập các số đến 1 000",
                        "Bài 2: Ôn tập phép cộng, phép trừ trong phạm vi 1 000",
                        "Bài 3: Tìm thành phần trong phép cộng, phép trừ",
                        "Bài 4: Ôn tập bảng nhân 2; 5, bảng chia 2; 5",
                        "Bài 5: Bảng nhân 3, bảng chia 3",
                        "Bài 6: Bảng nhân 4, bảng chia 4",
                        "Bài 7: Ôn tập hình học và đo lường",
                        "Bài 8: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 2: Bảng nhân, bảng chia",
                    "items": [
                        "Bài 9: Bảng nhân 6, bảng chia 6",
                        "Bài 10: Bảng nhân 7, bảng chia 7",
                        "Bài 11: Bảng nhân 8, bảng chia 8",
                        "Bài 12: Bảng nhân 9, bảng chia 9",
                        "Bài 13: Tìm thành phần trong phép nhân, phép chia",
                        "Bài 14: Một phần mấy",
                        "Bài 15: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 3: Làm quen với hình phẳng, hình khối",
                    "items": [
                        "Bài 16: Điểm ở giữa, trung điểm của đoạn thẳng",
                        "Bài 17: Hình tròn. Tâm, bán kính, đường kính của hình tròn",
                        "Bài 18: Góc, góc vuông, góc không vuông",
                        "Bài 19: Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông",
                        "Bài 21: Khối lập phương, khối hộp chữ nhật",
                        "Bài 22: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 4: Phép nhân, phép chia trong phạm vi 100",
                    "items": [
                        "Bài 23: Nhân số có hai chữ số với số có một chữ số",
                        "Bài 24: Gấp một số lên một số lần",
                        "Bài 25: Phép chia hết, phép chia có dư",
                        "Bài 26: Chia số có hai chữ số cho số có một chữ số",
                        "Bài 27: Giảm một số đi một số lần",
                        "Bài 28: Bài toán giải bằng hai bước tính",
                        "Bài 29: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 5: Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ",
                    "items": [
                        "Bài 30: Mi-li-mét",
                        "Bài 31: Gam",
                        "Bài 32: Mi-li-lít",
                        "Bài 33: Nhiệt độ. Đơn vị đo nhiệt độ",
                        "Bài 34: Thực hành và trải nghiệm với các đơn vị mi-li-mét, gam, mi-li-lít, độ C",
                        "Bài 35: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 6: Phép nhân, phép chia trong phạm vi 1000",
                    "items": [
                        "Bài 36: Nhân số có ba chữ số với số có một chữ số",
                        "Bài 37: Chia số có ba chữ số cho số có một chữ số",
                        "Bài 38: Biểu thức số. Tính giá trị của biểu thức số",
                        "Bài 39: So sánh số lớn gấp mấy lần số bé",
                        "Bài 40: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 7: Ôn tập học kì 1",
                    "items": [
                        "Bài 41: Ôn tập phép nhân, phép chia trong phạm vi 100, 1 000",
                        "Bài 42: Ôn tập biểu thức số",
                        "Bài 43: Ôn tập hình học và đo lường",
                        "Bài 44: Ôn tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 8: Các số đến 10 000",
                    "items": [
                        "Bài 45: Các số có bốn chữ số. Số 10 000",
                        "Bài 46: So sánh các số trong phạm vi 10 000",
                        "Bài 47: Làm quen với chữ số La Mã",
                        "Bài 48: Làm tròn số đến hàng chục, hàng trăm",
                        "Bài 49: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 9: Chu vi, diện tích một số hình phẳng",
                    "items": [
                        "Bài 50: Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông",
                        "Bài 51: Diện tích của một hình. Xăng-ti-mét vuông",
                        "Bài 52: Diện tích hình chữ nhật, diện tích hình vuông",
                        "Bài 53: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 10: Cộng, trừ, nhân, chia trong phạm vi 10 000",
                    "items": [
                        "Bài 54: Phép cộng trong phạm vi 10 000",
                        "Bài 55: Phép trừ trong phạm vi 10 000",
                        "Bài 56: Nhân số có bốn chữ số với số có một chữ số",
                        "Bài 57: Chia số có bốn chữ số cho số có một chữ số",
                        "Bài 58: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 11: Các số đến 100 000",
                    "items": [
                        "Bài 59: Các số có 5 chữ số. Số 100 000",
                        "Bài 60: So sánh các số trong phạm vi 100 000",
                        "Bài 61: Làm tròn số đến hàng nghìn, hàng chục nghìn",
                        "Bài 62: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 12: Cộng, trừ trong phạm vi 100 000",
                    "items": [
                        "Bài 63: Phép cộng trong phạm vi 100 000",
                        "Bài 64: Phép trừ trong phạm vi 100 000",
                        "Bài 65: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 13: Xem đồng hồ. Tháng - năm. Tiền Việt Nam",
                    "items": [
                        "Bài 66: Xem đồng hồ. Tháng - năm",
                        "Bài 67: Thực hành xem đồng hồ, xem lịch",
                        "Bài 68: Tiền Việt Nam",
                        "Bài 69: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 14: Nhân, chia trong phạm vi 100 000",
                    "items": [
                        "Bài 70: Nhân số có năm chữ số với số có một chữ số",
                        "Bài 71: Chia số có năm chữ số cho số có một chữ số",
                        "Bài 72: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 15: Làm quen với yếu tố thống kê, xác suất",
                    "items": [
                        "Bài 73: Thu thập, phân loại, ghi chép số liệu. Bảng số liệu",
                        "Bài 74: Khả năng xảy ra của một sự kiện"
                    ]
                },
                {
                    "group": "Chủ đề 16: Ôn tập cuối năm",
                    "items": [
                        "Bài 76: Ôn tập các số trong phạm vi 10 000, 100 000",
                        "Bài 77: Ôn tập phép cộng, phép trừ trong phạm vi 100 000",
                        "Bài 78: Ôn tập phép nhân, phép chia trong phạm vi 100 000",
                        "Bài 79: Ôn tập hình học và đo lường",
                        "Bài 80: Ôn tập bảng số liệu, khả năng xảy ra của một sự kiện",
                        "Bài 81: Ôn tập chung"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Chủ đề 1: Ôn tập và bổ sung",
                    "items": [
                        "Bài 1: Ôn tập các số đến 100 000",
                        "Bài 2: Ôn tập các phép tính trong phạm vi 100 000",
                        "Bài 3: Số chẵn, số lẻ",
                        "Bài 4: Biểu thức chứa chữ",
                        "Bài 5: Giải bài toán có ba bước tính",
                        "Bài 6: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 2: Góc và đơn vị đo góc",
                    "items": [
                        "Bài 7: Đo góc, đơn vị đo góc",
                        "Bài 8: Góc nhọn, góc tù, góc bẹt",
                        "Bài 9: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 3: Số có nhiều chữ số",
                    "items": [
                        "Bài 10: Số có sáu chữ số. Số 1 000 000",
                        "Bài 11: Hàng và lớp",
                        "Bài 12: Các số trong phạm vi lớp triệu",
                        "Bài 13: Làm tròn số đến hàng trăm nghìn",
                        "Bài 14: So sánh các số có nhiều chữ số",
                        "Bài 15: Làm quen với dãy số tự nhiên",
                        "Bài 16: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 4: Một số đơn vị đo đại lượng",
                    "items": [
                        "Bài 17: Yến, tạ, tấn",
                        "Bài 18: Đề-xi-mét vuông, mét vuông, mi-li-mét vuông",
                        "Bài 19: Giây, thế kỉ",
                        "Bài 20: Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng",
                        "Bài 21: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 5: Phép cộng và phép trừ",
                    "items": [
                        "Bài 22: Phép cộng các số có nhiều chữ số",
                        "Bài 23: Phép trừ các số có nhiều chữ số",
                        "Bài 24: Tính chất giao hoán và kết hợp của phép cộng",
                        "Bài 25: Tìm hai số biết tổng và hiệu của hai số đó",
                        "Bài 26: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 6: Đường vuông góc. Đường thẳng song song",
                    "items": [
                        "Bài 27: Hai đường thẳng vuông góc",
                        "Bài 28: Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc",
                        "Bài 29: Hai đường thẳng song song",
                        "Bài 30: Thực hành và trải nghiệm vẽ hai đường thẳng song song",
                        "Bài 31: Hình bình hành, hình thoi",
                        "Bài 32: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 7: Ôn tập học kì 1",
                    "items": [
                        "Bài 33: Ôn tập các số đến lớp triệu",
                        "Bài 34: Ôn tập phép cộng, phép trừ",
                        "Bài 35: Ôn tập hình học",
                        "Bài 36: Ôn tập đo lường",
                        "Bài 37: Ôn tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 8: Phép nhân và phép chia",
                    "items": [
                        "Bài 38: Nhân với số có một chữ số",
                        "Bài 39: Chia cho số có một chữ số",
                        "Bài 40: Tính chất giao hoán và kết hợp của phép nhân",
                        "Bài 41: Nhân, chia với 10, 100, 1 000, ...",
                        "Bài 42: Tính chất phân phối của phép nhân đối với phép cộng",
                        "Bài 43: Nhân với số có hai chữ số",
                        "Bài 44: Chia cho số có hai chữ số",
                        "Bài 45: Thực hành và trải nghiệm ước lượng trong tính toán",
                        "Bài 46: Tìm số trung bình cộng",
                        "Bài 47: Bài toán liên quan đến rút về đơn vị",
                        "Bài 48: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 9: Làm quen với yếu tố thống kê, xác suất",
                    "items": [
                        "Bài 49: Dãy số liệu thống kê",
                        "Bài 50: Biểu đồ cột",
                        "Bài 51: Số lần xuất hiện của một sự kiện",
                        "Bài 52: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 10: Phân số",
                    "items": [
                        "Bài 53: Khái niệm phân số",
                        "Bài 54: Phân số và phép chia số tự nhiên",
                        "Bài 55: Tính chất cơ bản của phân số",
                        "Bài 56: Rút gọn phân số",
                        "Bài 57: Quy đồng mẫu số các phân số",
                        "Bài 58: So sánh phân số",
                        "Bài 59: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 11: Phép cộng, phép trừ phân số",
                    "items": [
                        "Bài 60: Phép cộng phân số",
                        "Bài 61: Phép trừ phân số",
                        "Bài 62: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 12: Phép nhân, phép chia phân số",
                    "items": [
                        "Bài 63: Phép nhân phân số",
                        "Bài 64: Phép chia phân số",
                        "Bài 65: Tìm phân số của một số",
                        "Bài 66: Luyện tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 13: Ôn tập cuối năm",
                    "items": [
                        "Bài 67: Ôn tập số tự nhiên",
                        "Bài 68: Ôn tập phép tính với số tự nhiên",
                        "Bài 69: Ôn tập phân số",
                        "Bài 70: Ôn tập phép tính với phân số",
                        "Bài 71: Ôn tập hình học và đo lường",
                        "Bài 72: Ôn tập một số yếu tố thống kê và xác suất",
                        "Bài 73: Ôn tập chung"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Chủ đề 1: Ôn tập và bổ sung",
                    "items": [
                        "Bài 1: Ôn tập số tự nhiên",
                        "Bài 2: Ôn tập các phép tính với số tự nhiên",
                        "Bài 3: Ôn tập phân số",
                        "Bài 4: Phân số thập phân",
                        "Bài 5: Ôn tập các phép tính với phân số",
                        "Bài 6: Cộng, trừ hai phân số khác mẫu số",
                        "Bài 7: Hỗn số",
                        "Bài 8: Ôn tập hình học và đo lường"
                    ]
                },
                {
                    "group": "Chủ đề 2: Số thập phân",
                    "items": [
                        "Bài 10: Khái niệm số thập phân",
                        "Bài 11: So sánh các số thập phân",
                        "Bài 12: Viết số đo đại lượng dưới dạng số thập phân",
                        "Bài 13: Làm tròn số thập phân"
                    ]
                },
                {
                    "group": "Chủ đề 3: Một số đơn vị đo diện tích",
                    "items": [
                        "Bài 15: Ki-lô-mét vuông. Héc-ta",
                        "Bài 16: Các đơn vị đo diện tích",
                        "Bài 17: Thực hành và trải nghiệm với một số đơn vị đo đại lượng"
                    ]
                },
                {
                    "group": "Chủ đề 4: Các phép tính với số thập phân",
                    "items": [
                        "Bài 19: Phép cộng số thập phân",
                        "Bài 20: Phép trừ số thập phân",
                        "Bài 21: Phép nhân số thập phân",
                        "Bài 22: Phép chia số thập phân",
                        "Bài 23: Nhân, chia số thập phân với 10; 100; 1000;... hoặc với 0,1; 0,01; 0,001…"
                    ]
                },
                {
                    "group": "Chủ đề 5: Một số hình phẳng. Chu vi và diện tích",
                    "items": [
                        "Bài 25: Hình tam giác. Diện tích hình tam giác",
                        "Bài 26: Hình thang. Diện tích hình thang",
                        "Bài 27: Đường tròn. Chu vi và diện tích hình tròn",
                        "Bài 28: Thực hành và trải nghiệm đo, vẽ, lắp ghép, tạo hình"
                    ]
                },
                {
                    "group": "Chủ đề 6: Ôn tập học kì 1",
                    "items": [
                        "Bài 30: Ôn tập số thập phân",
                        "Bài 31: Ôn tập các phép tính với số thập phân",
                        "Bài 32: Ôn tập một số hình phẳng",
                        "Bài 33: Ôn tập diện tích, chu vi một số hình phẳng",
                        "Bài 34: Ôn tập đo lường",
                        "Bài 35: Ôn tập chung"
                    ]
                },
                {
                    "group": "Chủ đề 7: Tỉ số và các bài toán liên quan",
                    "items": [
                        "Bài 36: Tỉ số. Tỉ số phần trăm",
                        "Bài 37: Tỉ lệ bản đồ và ứng dụng",
                        "Bài 38: Tìm hai số khi biết tổng và tỉ số của hai số đó",
                        "Bài 39: Tìm hai số khi biết hiệu và tỉ số của hai số đó",
                        "Bài 40: Tìm tỉ số phần trăm của hai số",
                        "Bài 41: Tìm giá trị phần trăm của một số",
                        "Bài 42: Máy tính cầm tay",
                        "Bài 43: Thực hành và trải nghiệm sử dụng máy tính cầm tay"
                    ]
                },
                {
                    "group": "Chủ đề 8: Thể tích. Đơn vị đo thể tích",
                    "items": [
                        "Bài 45: Thể tích của một hình",
                        "Bài 46: Xăng-ti-mét khối. Đề-xi-mét khối",
                        "Bài 47: Mét khối"
                    ]
                },
                {
                    "group": "Chủ đề 9: Diện tích và thể tích của một số hình khối",
                    "items": [
                        "Bài 49: Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ",
                        "Bài 50: Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật",
                        "Bài 51: Diện tích xung quanh và diện tích toàn phần của hình lập phương",
                        "Bài 52: Thể tích của hình hộp chữ nhật",
                        "Bài 53: Thể tích của hình lập phương",
                        "Bài 54: Thực hành tính toán và ước lượng thể tích một số hình khối"
                    ]
                },
                {
                    "group": "Chủ đề 10: Số đo thời gian. Vận tốc. Các bài toán liên quan đến chuyển động đều",
                    "items": [
                        "Bài 56: Các đơn vị đo thời gian",
                        "Bài 57: Cộng, trừ số đo thời gian",
                        "Bài 58: Nhân, chia số đo thời gian với một số",
                        "Bài 59: Vận tốc của một chuyển động đều",
                        "Bài 60: Quãng đường, thời gian của một chuyển động đều",
                        "Bài 61: Thực hành tính toán và ước lượng về vận tốc, quãng đường, thời gian trong chuyển động đều"
                    ]
                },
                {
                    "group": "Chủ đề 11: Một số yếu tố thống kê và xác suất",
                    "items": [
                        "Bài 63: Thu thập, phân loại, sắp xếp các số liệu",
                        "Bài 64: Biểu đồ hình quạt tròn",
                        "Bài 65: Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện",
                        "Bài 66: Thực hành và trải nghiệm thu thập, phân tích, biểu diễn các số liệu thống kê"
                    ]
                },
                {
                    "group": "Chủ đề 12: Ôn tập cuối năm",
                    "items": [
                        "Bài 68: Ôn tập số tự nhiên, phân số, số thập phân",
                        "Bài 69: Ôn tập các phép tính với số tự nhiên, phân số, số thập phân",
                        "Bài 70: Ôn tập tỉ số, tỉ số phần trăm",
                        "Bài 71: Ôn tập hình học",
                        "Bài 72: Ôn tập đo lường",
                        "Bài 73: Ôn tập toán chuyển động đều",
                        "Bài 74: Ôn tập một số yếu tố thống kê và xác suất",
                        "Bài 75: Ôn tập chung"
                    ]
                }
            ]
        }
    },
    // Các môn còn lại: tên bài theo phân phối chương trình (đã bỏ các tiết/bài Luyện tập, Kiểm tra - đánh giá)
    "Tiếng Việt": {
        "lessons": {
            "1": [
                {
                    "group": "Tuần 1",
                    "items": [
                        "Làm quen với trường lớp, bạn bè, đồ dùng học tập",
                        "Làm quen với tư thế đọc viết nói nghe",
                        "Làm quen với các nét viết cơ bản, các chữ số, dấu thanh và bảng chữ cái",
                        "Luyện viết các nét cơ bản và các chữ số"
                    ]
                },
                {
                    "group": "Tuần 2",
                    "items": [
                        "Bài 1: A a",
                        "Bài 2: B b, dấu huyền",
                        "Bài 3: C c, dấu sắc",
                        "Bài 4: E e Ê ê",
                        "Bài 5: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 3",
                    "items": [
                        "Bài 6: O o, dấu hỏi",
                        "Bài 7: Ô ô, dấu nặng",
                        "Bài 8: D d Đ đ",
                        "Bài 9: Ơ ơ, dấu ngã",
                        "Bài 10: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 4",
                    "items": [
                        "Bài 11: I I K k",
                        "Bài 12: H h L l",
                        "Bài 13: U u Ư ư",
                        "Bài 14: Ch ch Kh kh",
                        "Bài 15: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 5",
                    "items": [
                        "Bài 16: M m N n",
                        "Bài 17: G g Gi gi",
                        "Bài 18: Gh gh Nh nh",
                        "Bài 19: Ng ng Ngh ngh",
                        "Bài 20: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 6",
                    "items": [
                        "Bài 21: R r S s",
                        "Bài 22: T t Tr tr",
                        "Bài 23: Th th ia",
                        "Bài 24: ua ưa",
                        "Bài 25: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 7",
                    "items": [
                        "Bài 26: Ph ph Qu qu",
                        "Bài 27: V v X x",
                        "Bài 28: Y y",
                        "Bài 30: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 8",
                    "items": [
                        "Bài 31: an ăn ân",
                        "Bài 32: on ôn ơn",
                        "Bài 33: en ên in un",
                        "Bài 34: am ăm âm",
                        "Bài 35: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 9",
                    "items": [
                        "Bài 36: om ôm ơm",
                        "Bài 37: em êm im um",
                        "Bài 38: ai ay ây",
                        "Bài 39: oi ôi ơi",
                        "Bài 40: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 10",
                    "items": [
                        "Bài 41: ui ưi",
                        "Bài 42: ao eo",
                        "Bài 43: au âu êu",
                        "Bài 44: iu ưu",
                        "Bài 45: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 11",
                    "items": [
                        "Bài 46: ac ăc âc",
                        "Bài 47: oc ôc uc ưc",
                        "Bài 48: at ăt ât",
                        "Bài 49: ot ôt ơt",
                        "Bài 50: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 12",
                    "items": [
                        "Bài 51: et êt it",
                        "Bài 52: ut ưt",
                        "Bài 53: ap ăp âp",
                        "Bài 54: op ôp ơp",
                        "Bài 55: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 13",
                    "items": [
                        "Bài 56: ep êp ip up",
                        "Bài 57: anh ênh inh",
                        "Bài 58: ach êch ich",
                        "Bài 59: ang ăng âng",
                        "Bài 60: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 14",
                    "items": [
                        "Bài 61: ong ông ung ưng",
                        "Bài 62: iêc iên iêp",
                        "Bài 63: iêng iêm yên",
                        "Bài 64: iêt iêu yêu",
                        "Bài 65: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 15",
                    "items": [
                        "Bài 66: uôi uôm",
                        "Bài 67: uôc uôt",
                        "Bài 68: uôn uông",
                        "Bài 69: ươi ươu",
                        "Bài 70: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 16",
                    "items": [
                        "Bài 71: ươc ươt",
                        "Bài 72: ươm ươp",
                        "Bài 73: ươn ương",
                        "Bài 74: oa oe",
                        "Bài 75: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 17",
                    "items": [
                        "Bài 76: oan oăn oat oăt",
                        "Bài 77: oai uê uy",
                        "Bài 78: uân uât",
                        "Bài 79: uyên uyêt",
                        "Bài 80: Ôn tập và kể chuyện"
                    ]
                },
                {
                    "group": "Tuần 18",
                    "items": [
                        "Bài 81: Ôn tập",
                        "Bài 82: Ôn tập",
                        "Bài 83: Ôn tập"
                    ]
                },
                {
                    "group": "Tuần 19",
                    "items": [
                        "Bài 1: Tôi là học sinh lớp 1",
                        "Bài 2: Đôi tai xấu xí",
                        "Bài 3: Bạn của gió"
                    ]
                },
                {
                    "group": "Tuần 20",
                    "items": [
                        "Bài 4: Giải thưởng tình bạn",
                        "Bài 5: Sinh nhật của voi con"
                    ]
                },
                {
                    "group": "Tuần 21",
                    "items": [
                        "Bài 1: Nụ hôn trên đôi bàn tay",
                        "Bài 2: Làm Anh",
                        "Bài 3: Cả nhà đi chơi núi"
                    ]
                },
                {
                    "group": "Tuần 22",
                    "items": [
                        "Bài 4: Quạt cho bà ngủ",
                        "Bài 5: Bữa cơm gia đình",
                        "Bài 6: Ngôi nhà"
                    ]
                },
                {
                    "group": "Tuần 23",
                    "items": [
                        "Bài 1: Tôi đi học",
                        "Bài 2: Đi học",
                        "Bài 3: Hoa yêu thương"
                    ]
                },
                {
                    "group": "Tuần 24",
                    "items": [
                        "Bài 4: Cây bàng và lớp học",
                        "Bài 5: Bác trống trường",
                        "Bài 6: Giờ ra chơi"
                    ]
                },
                {
                    "group": "Tuần 25",
                    "items": [
                        "Bài 1: Rửa tay trước khi ăn",
                        "Bài 2: Lời chào",
                        "Bài 3: Khi mẹ vắng nhà"
                    ]
                },
                {
                    "group": "Tuần 26",
                    "items": [
                        "Bài 4: Nếu không may bị lạc",
                        "Bài 5: Đèn giao thông"
                    ]
                },
                {
                    "group": "Tuần 27",
                    "items": [
                        "Bài 1: Kiến và chim bồ câu",
                        "Bài 2: Câu chuyện của rễ",
                        "Bài 3: Câu hỏi của sói"
                    ]
                },
                {
                    "group": "Tuần 28",
                    "items": [
                        "Bài 4: Chú bé chăn cừu",
                        "Bài 5: Tiếng vọng của núi"
                    ]
                },
                {
                    "group": "Tuần 29",
                    "items": [
                        "Bài 1: Loài chim của biển cả",
                        "Bài 2: Bảy sắc cầu vồng",
                        "Bài 3: Chúa tể rừng xanh"
                    ]
                },
                {
                    "group": "Tuần 30",
                    "items": [
                        "Bài 4: Cuộc thi tài năng rừng xanh",
                        "Bài 5: Cây liễu dẻo dai"
                    ]
                },
                {
                    "group": "Tuần 31",
                    "items": [
                        "Bài 1: Tia nắng đi đâu?",
                        "Bài 2: Trong giấc mơ buổi sáng",
                        "Bài 3: Ngày mới bắt đầu",
                        "Bài 4: Hỏi mẹ"
                    ]
                },
                {
                    "group": "Tuần 32",
                    "items": [
                        "Bài 5: Những cánh cò",
                        "Bài 6: Buổi trưa hè",
                        "Bài 7: Hoa phượng"
                    ]
                },
                {
                    "group": "Tuần 33",
                    "items": [
                        "Bài 1: Cậu bé thông minh",
                        "Bài 2: Lính cứu hỏa",
                        "Bài 3: Lớn lên bạn làm gì?"
                    ]
                },
                {
                    "group": "Tuần 34",
                    "items": [
                        "Bài 4: Ruộng bậc thang ở Sa Pa",
                        "Bài 5: Nhớ ơn",
                        "Bài 6: Du lịch biển Việt Nam"
                    ]
                },
                {
                    "group": "Tuần 35",
                    "items": [
                        "Ôn tập Bài 1",
                        "Ôn tập Bài 2",
                        "Ôn tập Bài 3",
                        "Ôn tập; Luyện tập, thực hành"
                    ]
                }
            ],
            "2": [
                {
                    "group": "Tuần 1",
                    "items": [
                        "Đọc: Tôi là học sinh lớp 2",
                        "Viết: Chữ hoa A",
                        "Nói và nghe: Những ngày hè của em",
                        "Đọc: Ngày hôm qua đâu rồi?",
                        "Viết: Nghe -viết: Ngày hôm qua đâu rồi? - Bảng chữ cái",
                        "Luyện viết đoạn: Viết đoạn văn giới thiệu về bản thân"
                    ]
                },
                {
                    "group": "Tuần 2",
                    "items": [
                        "Đọc: Niềm vui của Bi và Bống",
                        "Viết: Chữ hoa Ă, Â",
                        "Nói và nghe: Kể chuyện Niềm vui của Bi và Bống",
                        "Đọc: Làm việc thật là vui",
                        "Viết: Nghe -viết: Làm việc thật là vui - Bảng chữ cái",
                        "Luyện viết đoạn: Viết đoạn văn kể một việc làm ở nhà"
                    ]
                },
                {
                    "group": "Tuần 3",
                    "items": [
                        "Đọc: Em có xinh không?",
                        "Viết: Chữ hoa B",
                        "Nói và nghe: Kể chuyện Em có xinh không?",
                        "Bài 6: Một giờ học",
                        "Đọc: Một giờ học",
                        "Viết: Nghe -viết: Một giờ học - Bảng chữ cái",
                        "Luyện viết đoạn: Viết đoạn văn kể việc thường là"
                    ]
                },
                {
                    "group": "Tuần 4",
                    "items": [
                        "Đọc: Cây xấu hổ",
                        "Viết: Chữ hoa C",
                        "Nói và nghe: Kể chuyện Chú đỗ con",
                        "Bài 8: Cầu thủ dự bị",
                        "Đọc: Cầu thủ dự bị",
                        "Viết: Nghe -viết: Cầu thủ dự bị - Viết hoa tên người",
                        "Luyện viết đoạn: Viết đoạn văn kể về một hoạt động thể thao hoặc trò chơi"
                    ]
                },
                {
                    "group": "Tuần 5",
                    "items": [
                        "Đọc: Cô giáo lớp em",
                        "Viết: Chữ hoa D",
                        "Nói và nghe: Kể chuyện Cậu bé ham học",
                        "Bài 10: Thời khóa biểu",
                        "Đọc: Thời khóa biểu",
                        "Viết: Nghe -viết: Thời khóa biểu - Phân biệt: c/k, ch/tr. v/d",
                        "Luyện viết đoạn: Viết thời gian biểu"
                    ]
                },
                {
                    "group": "Tuần 6",
                    "items": [
                        "Đọc: Cái trống trường em",
                        "Viết: Chữ hoa Đ",
                        "Nói và nghe: Ngôi trường của em",
                        "Bài 12: Danh sách học sinh",
                        "Đọc: Danh sách học sinh",
                        "Viết: Nghe -viết: Cái trống trường em",
                        "Luyện viết đoạn: Lập danh sách học sinh(tổ)"
                    ]
                },
                {
                    "group": "Tuần 7",
                    "items": [
                        "Đọc: Yêu lắm trường ơi!",
                        "Viết: Chữ hoa E, Ê",
                        "Nói và nghe: Kể chuyện Bữa ăn trưa",
                        "Bài 14: Em học vẽ",
                        "Đọc: Em học vẽ",
                        "Viết: Nghe -viết: Em học vẽ",
                        "Luyện viết đoạn: Viết đoạn văn giới thiệu một đồ vật"
                    ]
                },
                {
                    "group": "Tuần 8",
                    "items": [
                        "Đọc: Cuốn sách của em",
                        "Viết: Chữ hoa G",
                        "Nói và nghe: Kể chuyện Họa mi, vẹt và quạ",
                        "Bài 16: Khi trang sách mở ra",
                        "Đọc: Khi trang sách mở ra",
                        "Viết: Nghe -viết: Khi trang sách mở ra",
                        "Luyện viết đoạn: Viết đoạn văn tả đồ dùng học tập"
                    ]
                },
                {
                    "group": "Tuần 10",
                    "items": [
                        "Đọc: Gọi bạn",
                        "Viết: Chữ hoa H",
                        "Nói và nghe: Kể chuyện Gọi bạn",
                        "Bài 18: Tớ nhớ cậu",
                        "Đọc: Tớ nhớ cậu",
                        "Viết: Nghe -viết: Tớ nhớ cậu",
                        "Luyện viết đoạn: Viết đoạn văn kể về một hoạt động em tham gia cùng bạn"
                    ]
                },
                {
                    "group": "Tuần 11",
                    "items": [
                        "Đọc: Chữ A và những người bạn",
                        "Viết: Chữ hoa J, K",
                        "Nói và nghe: Niềm vui của em",
                        "Bài 20: Nhím nâu kết bạn",
                        "Đọc: Nhím nâu kết bạn",
                        "Viết: Nghe -viết: Nhím nâu kết bạn",
                        "Luyện viết đoạn: Viết đoạn văn kể về một giờ gia chơi"
                    ]
                },
                {
                    "group": "Tuần 12",
                    "items": [
                        "Đọc: Thả diều",
                        "Viết: Chữ hoa L",
                        "Nói và nghe: Kể chuyện Chúng mình là bạn",
                        "Bài 22: Tớ là Lê – gô",
                        "Đọc: Tớ là lê - gô",
                        "Viết: Nghe -viết: Đồ chơi yêu thích",
                        "Luyện viết đoạn: Viết đoạn văn giới thiệu một đồ chơi"
                    ]
                },
                {
                    "group": "Tuần 13",
                    "items": [
                        "Đọc: Rồng rắn lên mây",
                        "Viết: Chữ hoa M",
                        "Nói và nghe: Kể chuyện Búp bê biết khóc",
                        "Bài 24: Nặn đồ chơi",
                        "Đọc: Nặn đồ chơi",
                        "Viết: Nghe -viết: Nặn đồ chơi",
                        "Luyện viết đoạn: Viết đoạn văn tả đồ chơi"
                    ]
                },
                {
                    "group": "Tuần 14",
                    "items": [
                        "Đọc: Sự tích hoa tỉ muội",
                        "Viết: Chữ hoa N",
                        "Nói và nghe: Kể chuyện Hai anh em",
                        "Bài 26: Em mang về yêu thương",
                        "Đọc: Em mang về yêu thương",
                        "Viết: Nghe -viết: Em mang về yêu thương",
                        "Luyện viết đoạn: Viết đoạn văn kể một việc người thân đã làm cho em"
                    ]
                },
                {
                    "group": "Tuần 15",
                    "items": [
                        "Đọc: Mẹ",
                        "Viết: Chữ hoa O",
                        "Nói và nghe: Kể chuyện Sự tích cây vú sữa",
                        "Bài 28: Trò chơi của bố",
                        "Đọc: Trò chơi của bố",
                        "Viết: Nghe -viết: Trò chơi của bố",
                        "Luyện viết đoạn: Viết đoạn văn thể hiện tình cảm đối với người thân"
                    ]
                },
                {
                    "group": "Tuần 16",
                    "items": [
                        "Đọc: Cánh cửa nhớ bà",
                        "Viết: Chữ hoa Ô, Ơ",
                        "Nói và nghe: Kể chuyện Bà cháu",
                        "Bài 30: Thương ông",
                        "Đọc: Thương ông",
                        "Viết: Nghe -viết: Thương ông",
                        "Luyện viết đoạn: Viết đoạn văn kể việc đã làm cùng người thân"
                    ]
                },
                {
                    "group": "Tuần 17",
                    "items": [
                        "Đọc: Ánh sáng của yêu thương",
                        "Viết: Chữ hoa P",
                        "Nói và nghe: Kể chuyện Ánh sáng của yêu thương",
                        "Bài 32: Chơi chong chóng",
                        "Đọc: Chơi chong chóng",
                        "Viết: Nghe -viết: Chơi chong chóng",
                        "Luyện viết đoạn: Viết tin nhắn"
                    ]
                },
                {
                    "group": "Tuần 19",
                    "items": [
                        "Đọc: Chuyện bốn mùa",
                        "Viết: Chữ hoa Q",
                        "Nói và nghe: Kể chuyện Chuyện bốn mùa",
                        "Bài 2: Mùa nước nổi",
                        "Đọc: Mùa nước nổi",
                        "Viết: Nghe -viết: Mùa nước nổi",
                        "Luyện viết đoạn: Viết đoạn văn tả một đồ vật"
                    ]
                },
                {
                    "group": "Tuần 20",
                    "items": [
                        "Đọc: Họa mi hót",
                        "Viết: Chữ hoa R",
                        "Nói và nghe: Kể chuyện Hồ nước và mây",
                        "Bài 4: Tết đến rồi",
                        "Đọc: Tết đến rồi",
                        "Viết: Nghe -viết: Tết đến rồi",
                        "Luyện viết đoạn: Viết thiệp chúc Tết"
                    ]
                },
                {
                    "group": "Tuần 21",
                    "items": [
                        "Đọc: Giọt nước và biển lớn",
                        "Viết: Chữ hoa S",
                        "Nói và nghe: Kể chuyện Chiếc đèn lồng",
                        "Bài 6: Mùa vàng",
                        "Đọc: Mùa vàng",
                        "Viết: Nghe -viết: Mùa vàng",
                        "Luyện viết đoạn: Viết đoạn văn kể về việc chăm sóc cây cối"
                    ]
                },
                {
                    "group": "Tuần 22",
                    "items": [
                        "Đọc: Hạt thóc",
                        "Viết: Chữ hoa T",
                        "Nói và nghe: Kể chuyện Sự tích cây khoai lang",
                        "Bài 8: Lũy tre",
                        "Đọc: Lũy tre",
                        "Viết: Nghe -viết: Lũy tre",
                        "Luyện viết đoạn: Viết đoạn văn kể lại một sự việc đã chứng kiến hoặc tham gia"
                    ]
                },
                {
                    "group": "Tuần 23",
                    "items": [
                        "Đọc: Vè chim",
                        "Viết: Chữ hoa U, Ư",
                        "Nói và nghe: Kể chuyện Cảm ơn họa mi",
                        "Bài 10: Khủng long",
                        "Đọc: Khủng Long",
                        "Viết: Nghe -viết: Khủng Long",
                        "Luyện viết đoạn: Viết đoạn văn giới thiệu tranh ảnh về một con vật"
                    ]
                },
                {
                    "group": "Tuần 24",
                    "items": [
                        "Đọc: Sự tích cây thì là",
                        "Viết: Chữ hoa V",
                        "Nói và nghe: Kể chuyện Sự tích cây thì là",
                        "Bài 12: Bờ tre đón khách",
                        "Đọc: Bờ tre đón khách",
                        "Viết: Nghe -viết: Bờ tre đón khách",
                        "Luyện viết đoạn: Viết đoạn văn kể về hoạt động của con vật"
                    ]
                },
                {
                    "group": "Tuần 25",
                    "items": [
                        "Đọc: Tiếng chổi tre",
                        "Viết: Chữ hoa X",
                        "Nói và nghe: Kể chuyện Hạt giống nhỏ",
                        "Đọc: Cỏ non cười rồi",
                        "Viết: Nghe -viết: Cỏ non cười rồi",
                        "Luyện viết đoạn: Viết xin lỗi"
                    ]
                },
                {
                    "group": "Tuần 26",
                    "items": [
                        "Đọc: Những con sao biển",
                        "Viết: Chữ hoa Y",
                        "Nói và nghe: Bảo vệ môi trường",
                        "Đọc: Tạm biệt cánh cam",
                        "Viết: Nghe -viết: Tạm biệt cánh cam",
                        "Luyện viết đoạn: Viết đoạn văn kể về việc làm bảo vệ môi trường"
                    ]
                },
                {
                    "group": "Tuần 28",
                    "items": [
                        "Viết: Chữ hoa A (kiểu 2)",
                        "Đọc: Những cách chào độc đáo",
                        "Nói và nghe: Kể chuyện Lớp học viết thư",
                        "Đọc: Thư viện biết đi",
                        "Viết: Nghe -viết: Thư viện biết đi",
                        "Luyện viết đoạn: Viết đoạn văn giới thiệu một đồ dùng học tập"
                    ]
                },
                {
                    "group": "Tuần 29",
                    "items": [
                        "Đọc: Cảm ơn anh hà mã",
                        "Viết: Chữ hoa M (kiểu 2)",
                        "Nói và nghe: Kể chuyện Cảm ơn anh hà mã",
                        "Đọc: Từ chú bồ câu đến in-tơ-net",
                        "Viết: Nghe -viết: Từ chú bồ câu đến in-tơ-net",
                        "Luyện viết đoạn: Viết đoạn văn tả một đồ dùng trong gia đình"
                    ]
                },
                {
                    "group": "Tuần 30",
                    "items": [
                        "Đọc: Mai An Tiêm",
                        "Viết: Chữ hoa: N (kiểu 2)",
                        "Nói và nghe: Kể chuyện Mai An Tiêm",
                        "Đọc: Thư gửi bố ngoài đảo",
                        "Viết: Nghe -viết: Thư gửi bố ngoài đảo",
                        "Luyện viết đoạn: Viết lời cảm ơn các chú bộ đội hải quân"
                    ]
                },
                {
                    "group": "Tuần 31",
                    "items": [
                        "Đọc: Bóp nát quả cam",
                        "Viết: Chữ hoa: Q (kiểu 2)",
                        "Nói và nghe: Kể chuyện Bóp nát quả cam",
                        "Đọc: Chiếc rễ đa tròn",
                        "Viết: Nghe -viết: Chiếc rễ đa tròn",
                        "Luyện viết đoạn: Viết đoạn văn kể về một sự việc"
                    ]
                },
                {
                    "group": "Tuần 32",
                    "items": [
                        "Đọc: Đất nước chúng mình",
                        "Viết: Chữ hoa : V (kiểu 2)",
                        "Nói và nghe: Kể chuyện Thánh Gióng",
                        "Đọc: Trên các miền đất nước",
                        "Viết: Nghe -viết: Trên các miền đất nước",
                        "Luyện viết đoạn: Viết đoạn văn giới thiệu một sản phẩm được làm từ tre hoặc gỗ"
                    ]
                },
                {
                    "group": "Tuần 33",
                    "items": [
                        "Đọc: Chuyện quả bầu",
                        "Viết: Ôn chữ hoa: A, M, N (kiểu 2)",
                        "Nói và nghe: Kể chuyện Chuyện quả bầu",
                        "Đọc: Khám phá đáy biển ở Trường Sa",
                        "Viết: Nghe -viết: Khám phá đáy biển ở Trường Sa",
                        "Luyện viết đoạn: Viết đoạn văn kể sự việc chứng kiến, tham gia"
                    ]
                },
                {
                    "group": "Tuần 34",
                    "items": [
                        "Đọc: Hồ Gươm",
                        "Viết: Ôn chữ hoa Q, V (kiểu 2)",
                        "Nói và nghe: Nói về quê hương, đất nước em",
                        "Đọc: Cánh đồng quê em",
                        "Viết: Nghe -viết: Cánh đồng quê em",
                        "Luyện viết đoạn: Viết đoạn văn kể công việc của người thân"
                    ]
                }
            ],
            "3": [
                {
                    "group": "Tuần 1",
                    "items": [
                        "Đọc: Ngày gặp lại",
                        "Nói và nghe: Mùa hè của em",
                        "Viết: Nghe – viết: Em yêu mùa hè",
                        "Đọc: Về thăm quê",
                        "Viết: Ôn chữ hoa: A, Ă, Â"
                    ]
                },
                {
                    "group": "Tuần 2",
                    "items": [
                        "Đọc: Cánh rừng trong nắng",
                        "Nói và nghe: Sự tích loài hoa của mùa hạ",
                        "Viết: Nghe – viết: Cánh rừng trong nắng",
                        "Đọc: Lần đầu ra biển"
                    ]
                },
                {
                    "group": "Tuần 3",
                    "items": [
                        "Đọc: Nhật kí tập bơi",
                        "Nói và nghe: Một buổi tập luyện",
                        "Viết: Nghe – viết: Mặt trời nhỏ",
                        "Đọc: Tập nấu ăn",
                        "Viết: Ôn chữ hoa B, C"
                    ]
                },
                {
                    "group": "Tuần 4",
                    "items": [
                        "Đọc: Mùa hè lấp lánh",
                        "Nói và nghe: Kể chuyện Chó Đốm con và mặt trời",
                        "Viết: Nghe – viết: Mùa hè lấp lánh",
                        "Đọc: Tạm biệt mùa hè"
                    ]
                },
                {
                    "group": "Tuần 5",
                    "items": [
                        "Đọc: Đi học vui sao",
                        "Nói và nghe: Tới lớp tới trường",
                        "Viết: Nhớ - viết: Đi học vui sao",
                        "Đọc: Con đường tới trường",
                        "Viết: Ôn chữ hoa D, Đ"
                    ]
                },
                {
                    "group": "Tuần 6",
                    "items": [
                        "Đọc: Lời giải toán đặc biệt",
                        "Nói và nghe: Kê chuyện Đội viên tương lai",
                        "Viết: Nghe – viết: Lời giải toán đặc biệt",
                        "Đọc: Bài tập làm văn"
                    ]
                },
                {
                    "group": "Tuần 7",
                    "items": [
                        "Đọc: Bàn tay cô giáo",
                        "Nói và nghe: Một giờ học thú vị",
                        "Viêt: Nghe – viết: Nghe thầy đọc thơ",
                        "Đọc: Cuộc họp của chữ viết",
                        "Viết: Ôn chữ hoa E, Ê"
                    ]
                },
                {
                    "group": "Tuần 8",
                    "items": [
                        "Đọc: Thư viện",
                        "Nói và nghe: Kể chuyện Mặt trời mọc ở .. đằng Tây!",
                        "Viết: Nghe – viết: Thư viện",
                        "Đọc: Ngày em vào đội"
                    ]
                },
                {
                    "group": "Tuần 9",
                    "items": [
                        "Ôn tập giữa học kì 1"
                    ]
                },
                {
                    "group": "Tuần 10",
                    "items": [
                        "Đọc: Ngưỡng cửa",
                        "Nói và nghe: Kể chuyện Sự tích nhà sàn",
                        "Viết: Nghe – viết: Đồ đạc trong nhà",
                        "Đọc: Món quà đặc biệt",
                        "Viết: Ôn chữ hoa G, H"
                    ]
                },
                {
                    "group": "Tuần 11",
                    "items": [
                        "Đọc: Khi cả nhà bé tí",
                        "Nói và nghe: Những người yêu thương",
                        "Viết: Nghe – viết: Khi cả nhà bé tí",
                        "Đọc: Trò chuyện cùng mẹ"
                    ]
                },
                {
                    "group": "Tuần 12",
                    "items": [
                        "Đọc: Tia nắng bé nhỏ",
                        "Nói và nghe: Kể chuyện Tia nắng bé nhỏ",
                        "Viết: Nghe – viết: Kho sách của ông bà",
                        "Đọc: Để cháu năm tay ông",
                        "Viết: Ôn chữ hoa I, K"
                    ]
                },
                {
                    "group": "Tuần 13",
                    "items": [
                        "Đọc: Tôi yêu em tôi",
                        "Nói và nghe: Tình cảm anh chị em",
                        "Viết: Nghe – viết: Tôi yêu em tôi",
                        "Đọc: Bạn nhỏ trong nhà"
                    ]
                },
                {
                    "group": "Tuần 14",
                    "items": [
                        "Đọc: Những bậc đá chạm mây",
                        "Nói và nghe: Kể chuyện những bậc đá chạm mây",
                        "Viết: Nghe – viết : Những bậc đá chạm mấy",
                        "Đọc: Đi tìm mặt trời",
                        "Viết: Ôn chữ hoa L"
                    ]
                },
                {
                    "group": "Tuần 15",
                    "items": [
                        "Đọc: Những chiếc áo ấm",
                        "Nói và nghe: Thêm sức thêm tài",
                        "Viết: Nghe – viết: Trong vườn",
                        "Đọc: Con đường của bé"
                    ]
                },
                {
                    "group": "Tuần 16",
                    "items": [
                        "Đọc: Ngôi nhà trong cỏ",
                        "Nói và nghe: Kể chuyện Hàng xóm của Tắc kè",
                        "Viết: Nghe – viết: Gió",
                        "Đọc: Những ngọn hải đăng",
                        "Viết: Ôn chữ hoa M, N"
                    ]
                },
                {
                    "group": "Tuần 17",
                    "items": [
                        "Đọc: Người làm đồ chơi",
                        "Nói và nghe: Kể chuyện Người làm đồ chơi",
                        "Viết: Nghe – viết: Người làm đồ chơi",
                        "Đọc: Cây bút thần"
                    ]
                },
                {
                    "group": "Tuần 18",
                    "items": [
                        "Ôn tập và đánh giá cuối học kì 1"
                    ]
                },
                {
                    "group": "Tuần 19",
                    "items": [
                        "Đọc: Bầu trời",
                        "Nói và nghe: Bầu trời trong mắt em",
                        "Viết: Nghe – viết: Buổi sáng",
                        "Đọc: Mưa",
                        "Viết: Ôn chữ hoa O, Ô, Ơ"
                    ]
                },
                {
                    "group": "Tuần 20",
                    "items": [
                        "Đọc: Cóc kiện trời",
                        "Nói và nghe: Kể chuyện Cóc kiện trời",
                        "Viết: Nghe – viết: Trăng trên biển",
                        "Đọc: Những cái tết đáng yêu"
                    ]
                },
                {
                    "group": "Tuần 21",
                    "items": [
                        "Đọc: Ngày hội rừng xanh",
                        "Nói và nghe: Rừng",
                        "Viết: Nghe – viết: Chim chích bông",
                        "Đọc: Cây gạo",
                        "Viết: Ôn chữ hoa P, Q"
                    ]
                },
                {
                    "group": "Tuần 22",
                    "items": [
                        "Đọc: Mặt trời xanh của tôi",
                        "Nói và nghe: Kể chuyện Sự tích hoa mào gà",
                        "Viết: Nhớ - viết: Mặt trời xanh của tôi",
                        "Đọc: Bầy voi rừng Trường Sươn"
                    ]
                },
                {
                    "group": "Tuần 23",
                    "items": [
                        "Đọc: lời kêu gọi toàn dân tập thể dục",
                        "Nói và nghe: Học từ bạn",
                        "Viết: Nghe- viết: Lời kêu gọi toàn dân tập thể dục",
                        "Đọc: Quả hồng của thỏ con",
                        "Viết: Ôn chữ hoa R, S"
                    ]
                },
                {
                    "group": "Tuần 24",
                    "items": [
                        "Đọc: Chuyện bên cửa sổ",
                        "Nói và nghe: Kể chuyện Cậu bé đánh giầy",
                        "Viết: Nghe – viết: Chuyện bên cửa sổ",
                        "Đọc: Tay trái và tay phải"
                    ]
                },
                {
                    "group": "Tuần 25",
                    "items": [
                        "Đọc: Mèo đi câu cá",
                        "Nói và nghe: Cùng vui làm việc",
                        "Viết: Nghe – viết: Bài học của gấu",
                        "Đọc: Học nghề",
                        "Viết: Ôn chữ hoa T, U, Ư"
                    ]
                },
                {
                    "group": "Tuần 26",
                    "items": [
                        "Đọc: Ngày như thế nào là đẹp?",
                        "Nói và nghe: Kể chuyện Ngày như thế nào là đẹp?",
                        "Viết: Nghe – viết: Ngày như thế nào là đẹp?",
                        "Đọc: A lô, tớ đây"
                    ]
                },
                {
                    "group": "Tuần 27",
                    "items": [
                        "Ôn tập giữa học kì 2"
                    ]
                },
                {
                    "group": "Tuần 28",
                    "items": [
                        "Đọc: Đất nước là gì?",
                        "Nói và nghe: Cảnh đẹp đất nước",
                        "Viết: Nghe – viết: Bàn em",
                        "Đọc: Núi quê tôi",
                        "Viết: Ôn viết chữ hoa V, X"
                    ]
                },
                {
                    "group": "Tuần 29",
                    "items": [
                        "Đọc: Sông Hương",
                        "Nói và nghe: Kể chuyện Sơn Tinh, Thủy Tính",
                        "Viết: Nghe – viết: Chợ Hòn Gai",
                        "Đọc: Tiếng nước mình"
                    ]
                },
                {
                    "group": "Tuần 30",
                    "items": [
                        "Đọc: Nhà rông",
                        "Nói và nghe: Quê hương em",
                        "Viết: Nghe – viết: Nhà rông",
                        "Đọc: Sự tích ông Đùng, bà Đùng",
                        "Viết: Ôn chữ hoa Y"
                    ]
                },
                {
                    "group": "Tuần 31",
                    "items": [
                        "Đọc: Hai Bà Trưng",
                        "Nói và nghe: Kể chuyện Hai Bà Trưng",
                        "Viết: Nghe – viết: Hai Bà Trưng",
                        "Đọc: Cùng bác qua suối"
                    ]
                },
                {
                    "group": "Tuần 32",
                    "items": [
                        "Đọc: Ngọn lửa ô – lim - pích",
                        "Nói và nghe: Kể chuyện: Đất quý, đất yêu",
                        "Viết: Nghe – viết: Ngọn lửa o – lim - pích",
                        "Đọc: Rô – bốt ở quanh ta",
                        "Viết: Ôn chữ hoa A, Ă, Â, Q ( kiểu 2)"
                    ]
                },
                {
                    "group": "Tuần 33",
                    "items": [
                        "Đọc: Thư của ông Trái Đất gửi các bạn nhỏ",
                        "Nói và nghe: Môi trường của chúng ta",
                        "Viết: Nghe – viết: Em nghĩ về Trái Đất",
                        "Đọc: Những điều nhỏ tớ làm cho trái đất"
                    ]
                },
                {
                    "group": "Tuần 34",
                    "items": [
                        "Đọc: Bác sĩ Y – éc – xanh",
                        "Nói và nghe: Người nổi tiếng",
                        "Viết: Nghe – viết: Bác sĩ Y – éc – xanh",
                        "Đọc: Một mái nhà chung",
                        "Viết: Ôn chữ hoa M, N, V ( kiểu 2)"
                    ]
                },
                {
                    "group": "Tuần 35",
                    "items": [
                        "Ôn tập và đánh giá cuối học kì 2"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Tuần 1",
                    "items": [
                        "Đọc: Điều kỳ diệu",
                        "LTVC: Danh từ",
                        "Viết: Tìm hiểu đoạn văn và câu chủ đề",
                        "Đọc: Thi nhạc",
                        "Viết: Tìm hiểu cách viết đoạn văn nêu ý kiến",
                        "Nói và nghe: Tôi và bạn"
                    ]
                },
                {
                    "group": "Tuần 2",
                    "items": [
                        "Đọc: Anh em sinh đôi",
                        "Luyện từ và câu: Danh từ chung, danh từ riêng",
                        "Viết: Tìm ý cho đoạn văn nêu ý kiến",
                        "Đọc: Công chúa và người dẫn chuyện",
                        "Viết: Viết đoạn văn nêu ý kiến"
                    ]
                },
                {
                    "group": "Tuần 3",
                    "items": [
                        "Đọc: Thằn lằn xanh và tắc kè",
                        "Luyện từ và câu: Luyện tập về danh từ",
                        "Viết: Trả bài viết đoạn văn nêu ý kiến",
                        "Đọc: Nghệ sĩ trống",
                        "Viết: Tìm hiểu cách viết báo cáo thảo luận nhóm",
                        "Nói và nghe: Kể chuyện: Bốn anh tài"
                    ]
                },
                {
                    "group": "Tuần 4",
                    "items": [
                        "Đọc: Những bức chân dung",
                        "Luyện từ và câu: Quy tắc viết tên cơ quan, tổ chức",
                        "Viết: Lập dàn ý cho báo cáo thảo luận nhóm",
                        "Đọc: Đò ngang",
                        "Viết: Viết báo cáo thảo luận nhóm"
                    ]
                },
                {
                    "group": "Tuần 5",
                    "items": [
                        "Đọc: Bầu trời trong quả trứng",
                        "Luyện từ và câu: Động từ",
                        "Viết: Tìm hiểu cách viết bài văn thuật lại một sự việc",
                        "Đọc: Tiếng nói của cỏ cây",
                        "Viết: Lập dàn ý cho bài văn thuật lại một sự việc",
                        "Nói và nghe: Trải nghiệm đáng nhớ"
                    ]
                },
                {
                    "group": "Tuần 6",
                    "items": [
                        "Đọc: Tập làm văn",
                        "Luyện từ và câu: Luyện tập về động từ",
                        "Viết: Viết bài văn thuật lại một sự việc",
                        "Đọc: Nhà phát minh 6 tuổi",
                        "Viết: Tìm hiểu cách viết bài văn kể lại một câu chuyện"
                    ]
                },
                {
                    "group": "Tuần 7",
                    "items": [
                        "Đọc: Con vẹt xanh",
                        "Viết: Luyện viết mở bài, kết bài cho BV kể lại một câu chuyện",
                        "Đọc: Chân trời cuối phố",
                        "Viết: Lập dàn ý cho bài văn kể lại một câu chuyện",
                        "Nói và nghe: Việc làm có ích"
                    ]
                },
                {
                    "group": "Tuần 8",
                    "items": [
                        "Đọc: Gặt chữ trên non",
                        "Luyện từ và câu: Cách dùng và công dụng của từ điển",
                        "Viết: Viết bài văn kể lại một câu chuyện",
                        "Đọc: Trước ngày xa quê",
                        "Viết: Trả bài văn kể lại một câu chuyện"
                    ]
                },
                {
                    "group": "Tuần 9",
                    "items": [
                        "Ôn tập và đánh giá giữa học kì I"
                    ]
                },
                {
                    "group": "Tuần 10",
                    "items": [
                        "Đọc: Vẽ màu",
                        "Luyện từ và câu: Biện pháp nhân hoá",
                        "Viết: Tìm hiểu cách viết đoạn văn tưởng tượng",
                        "Đọc: Đồng cỏ nở hoa",
                        "Viết: Tìm ý cho đoạn văn tưởng tượng",
                        "Nói và nghe: Chúng em sáng tạo"
                    ]
                },
                {
                    "group": "Tuần 11",
                    "items": [
                        "Đọc: Thanh âm của núi",
                        "Luyện từ và câu: Luyện tập vê biện pháp nhân hoá",
                        "Viết: Viết đoạn văn tưởng tượng",
                        "Đọc: Bầu trời mùa thu",
                        "Viết: Trả bài viết đoạn văn tưởng tượng"
                    ]
                },
                {
                    "group": "Tuần 12",
                    "items": [
                        "Đọc: Làm thỏ con bằng giấy",
                        "Luyện từ và câu: Tính từ",
                        "Viết: Tìm hiểu cách viết hướng dẫn thực hiện một công việc",
                        "Đọc: Bức tường có nhiều phép lạ",
                        "Viết: Viết hướng dẫn thực hiện một công việc",
                        "Nói và nghe: Nhà phát minh và bà cụ"
                    ]
                },
                {
                    "group": "Tuần 13",
                    "items": [
                        "Đọc: Bét -tô - ven và Bản xô – nát ánh trăng",
                        "Luyện từ và câu: Luyện tập về tính từ",
                        "Viết: Tìm hiểu cách viết đơn",
                        "Đọc: Người tìm đường lên các vì sao",
                        "Viết: Viết đơn"
                    ]
                },
                {
                    "group": "Tuần 14",
                    "items": [
                        "Đọc: Bay cùng ước mơ",
                        "Viết: Tìm hiểu cách viết bài văn miêu tả con vật",
                        "Đọc: Con trai người làm vườn",
                        "Viết: Quan sát con vật",
                        "Nói và nghe: Ước mơ của em"
                    ]
                },
                {
                    "group": "Tuần 15",
                    "items": [
                        "Đọc: Nếu em có một khu vườn",
                        "Luyện từ và câu: Dấu gạch ngang",
                        "Viết: Luyện viết đoạn văn miêu tả con vật",
                        "Đọc: Bốn mùa mơ ước",
                        "Viết: Lập dàn ý cho bài văn miêu tả con vật"
                    ]
                },
                {
                    "group": "Tuần 16",
                    "items": [
                        "Đọc: Ở vương quốc tương lai",
                        "Luyện từ và câu: Luyện tập về dấu gạch ngang",
                        "Viết: Viết bài văn miêu tả con vật",
                        "Đọc: Cánh chim nhỏ",
                        "Viết: Trả bài văn miêu tả con vật",
                        "Nói và nghe: Đôi cánh của ngựa trắng"
                    ]
                },
                {
                    "group": "Tuần 17",
                    "items": [
                        "Đọc: Nếu chúng mình có phép lạ",
                        "Luyện từ và câu: Luyện tập về danh từ, động từ, tính từ",
                        "Viết: Tìm hiểu cách viết thư",
                        "Đọc: Anh Ba",
                        "Viết: Viết thư"
                    ]
                },
                {
                    "group": "Tuần 18",
                    "items": [
                        "ÔN TẬP VÀ ĐÁNH GIÁ CUỐI HỌC KÌ I"
                    ]
                },
                {
                    "group": "Tuần 19",
                    "items": [
                        "Đọc: Hải Thượng Lãn Ông",
                        "LTVC: Câu",
                        "Viết: Tìm hiểu cách viết đoạn văn nêu tình cảm, cảm xúc",
                        "Đọc: Vệt phấn trên mặt bàn",
                        "Viết: Tìm ý cho đoạn văn nêu tình cảm, cảm xúc về một người gần gũi, thân thiết",
                        "Nói và nghe: Giúp bạn"
                    ]
                },
                {
                    "group": "Tuần 20",
                    "items": [
                        "Đọc: Ông Bụt đã đến",
                        "LTVC: Hai thành phần chính của câu",
                        "Viết: Viết đoạn văn nêu tình cảm, cảm xúc về một người gần gũi, thân thiết",
                        "Đọc: Quả ngọt cuối mùa",
                        "Viết: Tìm ý cho đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học"
                    ]
                },
                {
                    "group": "Tuần 21",
                    "items": [
                        "Đọc: Tờ báo tường của tôi",
                        "LTVC: Luyện tập về chủ ngữ",
                        "Viết: Viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học",
                        "Đọc: Tiếng ru",
                        "Viết: Trả bài viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học",
                        "Nói và nghe: Kể chuyện bài học quý"
                    ]
                },
                {
                    "group": "Tuần 22",
                    "items": [
                        "Đọc: Con muốn làm một cái cây",
                        "LTVC: Luyện tập về vị ngữ",
                        "Viết: Tìm hiểu cách viết hướng dẫn sử dụng một sản phẩm",
                        "Đọc: Trên khóm tre đầu ngõ",
                        "Viết:Viết hướng dẫn sử dụng một sản phẩm"
                    ]
                },
                {
                    "group": "Tuần 23",
                    "items": [
                        "Đọc: Sự tích con Rồng cháu Tiên",
                        "LTVC: Luyện tập về hai thành phần chính của câu",
                        "Đọc: Cảm xúc Trường Sa",
                        "Nói và nghe: Những tấm gương sáng"
                    ]
                },
                {
                    "group": "Tuần 24",
                    "items": [
                        "Đọc: Sáng tháng Năm",
                        "LTVC: Trạng ngữ",
                        "Đọc: Chàng trai làng Phù Ủng"
                    ]
                },
                {
                    "group": "Tuần 25",
                    "items": [
                        "Đọc: Vườn của ông tôi",
                        "LTVC: Trạng ngữ chỉ thời gian, nơi chốn",
                        "Đọc: Trong lời mẹ hát",
                        "Nói và nghe: Truyền thống Uống nước nhớ nguồn"
                    ]
                },
                {
                    "group": "Tuần 26",
                    "items": [
                        "Đọc: Người thầy đầu tiên của bố tôi",
                        "LTVC: Trạng ngữ chỉ nguyên nhân, mục đích",
                        "Đọc: Ngựa biên phòng",
                        "Viết :Trả bài văn thuật lại một sự việc"
                    ]
                },
                {
                    "group": "Tuần 27",
                    "items": [
                        "ÔN TẬP VÀ ĐÁNH GIÁ GIỮA HỌC KỲ II"
                    ]
                },
                {
                    "group": "Tuần 28",
                    "items": [
                        "Đọc: Cây đa quê hương",
                        "LTVC: Trạng ngữ chỉ phương tiện",
                        "Viết: Tìm hiểu cách viết bài văn miêu tả cây cối",
                        "Đọc: Bước mùa xuân",
                        "Viết: Tìm hiểu cách viết bài văn miêu tả cây cối (tiếp theo)",
                        "Nói và nghe: Những miền quê yêu dấu"
                    ]
                },
                {
                    "group": "Tuần 29",
                    "items": [
                        "Đọc: Đi hội chùa Hương",
                        "LTVC: Dấu ngoặc kép",
                        "Viết: Dấu ngoặc kép",
                        "Đọc: Chiều ngoại ô",
                        "Viết: Luyện viết đoạn văn miêu tả cây cối"
                    ]
                },
                {
                    "group": "Tuần 30",
                    "items": [
                        "Đọc: Những cánh buồm",
                        "LTVC: Dấu ngoặc đơn",
                        "Viết: Luyện viết mở bài, kết bài cho bài văn miêu tả cây cối",
                        "Đọc: Cái cầu",
                        "Viết: Lập dàn ý cho bài văn miêu tả cây cối",
                        "Nói và nghe: Kể chuyện Về quê ngoại"
                    ]
                },
                {
                    "group": "Tuần 31",
                    "items": [
                        "Đọc: Đường đi Sa Pa",
                        "LTVC: Luyện tập viết tên cơ quan, tổ chức",
                        "Viết :Viết bài văn miêu tả cây cối",
                        "Đọc: Quê ngoại",
                        "Viết: Trả bài văn miêu tả cây cối"
                    ]
                },
                {
                    "group": "Tuần 32",
                    "items": [
                        "Đọc: Khu bảo tồn động vật hoang dã Ngô-rông-gô-rô",
                        "LTVC: Lựa chọn từ ngữ",
                        "Đọc: Ngôi nhà của yêu thương",
                        "Nói và nghe: Chung tay bảo vệ động vật"
                    ]
                },
                {
                    "group": "Tuần 33",
                    "items": [
                        "Đọc: Băng tan",
                        "LTVC: Luyện tập lựa chọn từ ngữ",
                        "Đọc: Chuyến du lịch thú vị",
                        "Viết: Hướng dẫn cách viết thư"
                    ]
                },
                {
                    "group": "Tuần 34",
                    "items": [
                        "Đọc: Lễ hội ở Nhật Bản",
                        "LTVC: Luyện tập về dấu câu",
                        "Đọc : Ngày hội",
                        "Viết: Viết Giấy mời",
                        "Nói và nghe: Cuộc sống xanh"
                    ]
                },
                {
                    "group": "Tuần 35",
                    "items": [
                        "Ôn tập và đánh giá cuối năm học"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Tuần 1",
                    "items": [
                        "Đọc: Thanh âm của gió",
                        "Luyện từ và câu: Luyện tập về danh từ, động từ, tính từ",
                        "Viết: Tìm hiểu cách viết bài văn kể chuyện sáng tạo",
                        "Đọc: Cánh đồng hoa",
                        "Viết: Tìm hiểu cách viết bài văn kể chuyện sáng tạo (tiếp theo)",
                        "Đọc mở rộng: Đọc mở rộng"
                    ]
                },
                {
                    "group": "Tuần 2",
                    "items": [
                        "Đọc: Tuổi Ngựa",
                        "Luyện từ và câu: Đại từ",
                        "Viết: Lập dàn ý cho bài văn kể chuyện sáng tạo",
                        "Đọc: Bến sông tuổi thơ",
                        "Viết: Viết bài văn kể chuyện sáng tạo",
                        "Nói và nghe: Những câu chuyện thú vị"
                    ]
                },
                {
                    "group": "Tuần 3",
                    "items": [
                        "Đọc: Tiếng hạt nảy mầm",
                        "Luyện từ và câu: Luyện tập về đại từ",
                        "Viết: Đánh giá, chỉnh sửa bài văn kể chuyện sáng tạo",
                        "Đọc: Ngôi sao sân cỏ",
                        "Viết: Tìm hiểu cách viết báo cáo công việc"
                    ]
                },
                {
                    "group": "Tuần 4",
                    "items": [
                        "Đọc: Bộ sưu tập độc đáo",
                        "Luyện từ và câu: Luyện tập về đại từ (tiếp theo)",
                        "Viết: Viết báo cáo công việc",
                        "Đọc: Hành tinh kì lạ",
                        "Viết: Đánh giá, chỉnh sửa báo cáo công việc",
                        "Nói và nghe: Những điểm vui chơi lí thú"
                    ]
                },
                {
                    "group": "Tuần 5",
                    "items": [
                        "Đọc: Trước cổng trời",
                        "Luyện từ và câu: Từ đồng nghĩa",
                        "Viết: Tìm hiểu cách viết bài văn tả phong cảnh",
                        "Đọc: Kì diệu rừng xanh",
                        "Viết: Tìm hiểu cách viết bài văn tả phong cảnh (tiếp theo)"
                    ]
                },
                {
                    "group": "Tuần 6",
                    "items": [
                        "Đọc: Hang Sơn Đoòng - Những điều kì thú",
                        "Luyện từ và câu: Luyện tập về từ đồng nghĩa",
                        "Viết: Viết mở bài và kết bài cho bài văn tả phong cảnh",
                        "Đọc: Những hòn đảo trên vịnh Hạ Long",
                        "Viết: Quan sát phong cảnh",
                        "Nói và nghe: Bảo tồn động vật hoang dã"
                    ]
                },
                {
                    "group": "Tuần 7",
                    "items": [
                        "Đọc: Mầm non",
                        "Luyện từ và câu: Từ đa nghĩa",
                        "Viết: Lập dàn ý cho bài văn tả phong cảnh",
                        "Đọc: Những ngọn núi nóng rẫy",
                        "Viết: Viết đoạn văn tả phong cảnh"
                    ]
                },
                {
                    "group": "Tuần 8",
                    "items": [
                        "Đọc: Bài ca về mặt trời",
                        "Luyện từ và câu: Luyện tập về từ đa nghĩa",
                        "Viết: Viết bài văn tả phong cảnh",
                        "Đọc:Xin chào, Xa-ha-ra",
                        "Viết: Đánh giá, chỉnh sửa bài văn tả phong cảnh",
                        "Nói và nghe: Cảnh đẹp thiên nhiên"
                    ]
                },
                {
                    "group": "Tuần 9",
                    "items": [
                        "Ôn tập: Ôn tập và đánh giá giữa HKI"
                    ]
                },
                {
                    "group": "Tuần 10",
                    "items": [
                        "Đọc: Thư gửi các học sinh",
                        "Luyện từ và câu: Sử dụng từ điển",
                        "Viết: Tìm hiểu cách đoạn văn giới thiệu nhân vật trong một cuốn sách",
                        "Đọc: Tấm gương tự học",
                        "Viết: Tìm ý cho đoạn văn giới thiệu nhân vật trong một cuốn sách"
                    ]
                },
                {
                    "group": "Tuần 11",
                    "items": [
                        "Đọc: Trải nghiệm để sáng tạo",
                        "Luyện từ và câu:Luyện tập sử dụng từ điển",
                        "Viết: Viết đoạn văn giới thiệu nhân vật trong một cuốn sách",
                        "Đọc: Khổ luyện thành tài",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn giới thiệu nhân vật trong một cuốn sách",
                        "Nói và nghe: Cuốn sách tôi yêu"
                    ]
                },
                {
                    "group": "Tuần 12",
                    "items": [
                        "Đọc: Thế giới trong trang sách",
                        "Luyện từ và câu: Dấu gạch ngang",
                        "Viết:Tìm hiểu cách viết đoạn văn thể hiện tình cảm, cảm xúc về một câu chuyện",
                        "Đọc: Từ những câu chuyện ấu thơ",
                        "Viết: Tìm ý cho đoạn văn thể hiện tình cảm, cảm xúc về một câu chuyện"
                    ]
                },
                {
                    "group": "Tuần 13",
                    "items": [
                        "Đọc: Giới thiệu sách Dế Mèn phiêu lưu kí",
                        "Luyện từ và câu: Luyện tập về dấu gạch ngang",
                        "Viết: Viết đoạn văn thể hiện tình cảm, cảm xúc về một câu chuyện",
                        "Đọc: Tinh thần học tập của nhà Phi-lít",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn thể hiện tình cảm, cảm xúc về một câu chuyện",
                        "Nói và nghe: Lợi ích của tự học"
                    ]
                },
                {
                    "group": "Tuần 14",
                    "items": [
                        "Đọc: Tiếng đàn ba-la-lai-ca trên sông Đà",
                        "Luyện từ và câu: Biện pháp điệp từ, điệp ngữ",
                        "Viết: Tìm hiểu cách viết đoạn văn thể hiện tình cảm, cảm xúc về một bài thơ",
                        "Đọc: Trí tưởng tượng phong phú",
                        "Viết: Tìm ý cho đoạn văn thể hiện tình cảm, cảm xúc về một bài thơ"
                    ]
                },
                {
                    "group": "Tuần 15",
                    "items": [
                        "Đọc: Tranh làng Hồ",
                        "Luyện từ và câu: Luyện tập về diệp từ, điệp ngữ",
                        "Viết: Viết đoạn văn thể hiện tình cảm, cảm xúc về một bài thơ",
                        "Đọc: Tập hát quan họ",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn thể hiện tình cảm, cảm xúc về một bài thơ",
                        "Nói và nghe: Chương trình nghệ thuật em yêu thích"
                    ]
                },
                {
                    "group": "Tuần 16",
                    "items": [
                        "Đọc: Chú ốc sên bay",
                        "Luyện từ và câu: Kết từ",
                        "Viết: Tìm hiểu cách viết đoạn văn giới thiệu nhân vật trong một bộ phim hoạt hình",
                        "Đọc: Nghệ thuật múa ba lê",
                        "Viết: Tím ý cho đoạn văn giới thiệu nhân vật trong một bộ phim hoạt hình"
                    ]
                },
                {
                    "group": "Tuần 17",
                    "items": [
                        "Đọc: Một ngôi chùa độc đáo",
                        "Luyện từ và câu: Luyện tập về kết từ",
                        "Viết:Viết đoạn văn giới thiệu nhân vật trong một bộ phim hoạt hình",
                        "Đọc: Sự tích chú Tễu",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn giới thiệu nhân vật trong một bộ phim hoạt hình",
                        "Nói và nghe: Bộ phim yêu thích"
                    ]
                },
                {
                    "group": "Tuần 18",
                    "items": [
                        "Ôn tập: Ôn tập và đánh giá cuối HKI"
                    ]
                },
                {
                    "group": "Tuần 19",
                    "items": [
                        "Đọc: Tiếng hát của người đá",
                        "Luyện từ và câu: Câu đơn và câu ghép",
                        "Viết: Tìm hiểu cách viết bài văn tả người",
                        "Đọc: Khúc hát ru những em bé lớn trên lưng mẹ",
                        "Viết: Viết mở bài và kết bài cho bài văn tả người"
                    ]
                },
                {
                    "group": "Tuần 20",
                    "items": [
                        "Đọc: Hạt gạo làng ta",
                        "Luyện từ và câu: Cách nối các vế câu ghép",
                        "Viết: Quan sát để viết bài văn tả người",
                        "Đọc: Hộp quà màu thiên thanh",
                        "Viết: Lập dàn ý cho bài văn tả người",
                        "Nói và nghe: Nét đẹp học đường"
                    ]
                },
                {
                    "group": "Tuần 21",
                    "items": [
                        "Đọc: Giỏ hoa tháng Năm",
                        "Luyện từ và câu: Cách nối các vế câu ghép (Tiếp theo)",
                        "Viết:Viết đoạn văn tả người",
                        "Đọc: Thư của bố",
                        "Viết: Viết bài văn tả người (Bài viết số 1)"
                    ]
                },
                {
                    "group": "Tuần 22",
                    "items": [
                        "Đọc: Đoàn thuyền đánh cá",
                        "Luyện từ và câu: Luyện tập về câu ghép",
                        "Viết: Đánh giá, chỉnh sửa bài văn tả người",
                        "Đọc: Khu rừng của Mát",
                        "Viết: Viết bài văn tả người (Bài viết số 2",
                        "Nói và nghe: Những ý kiến khác biệt"
                    ]
                },
                {
                    "group": "Tuần 23",
                    "items": [
                        "Đọc: Hội thổi cơm thi ở Đồng Văn",
                        "Luyện từ và câu: Liên kết câu bằng cách lặp từ ngữ",
                        "Viết: Tìm hiểu cách viết đoạn văn thể hiện tình cảm, cảm xúc về một sự việc",
                        "Đọc: Những búp chè trên cây cổ thụ",
                        "Viết: Tìm ý cho đoạn văn thể hiện tình cảm, cảm xúc về một sự việc"
                    ]
                },
                {
                    "group": "Tuần 24",
                    "items": [
                        "Đọc: Hương cốm mùa thu",
                        "Luyện từ và câu: Liên kết câu bằng từ ngữ nối",
                        "Viết: Viết đoạn văn thể hiện tình cảm, cảm xúc về một sự việc",
                        "Đọc: Vũ điệu trên tiền thổ cẩm",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn thể hiện tình cảm, cảm xúc về một sự việc",
                        "Nói và nghe:Địa diểm tham quan, du lịch"
                    ]
                },
                {
                    "group": "Tuần 25",
                    "items": [
                        "Đọc: Đàn t'rưng – tiếng ca đại ngàn",
                        "Luyện từ và câu: Liên kết câu bằng từ ngữ thay thế",
                        "Viết: Tìm hiểu cách viết chương trình hoạt động",
                        "Đọc: Đường quê Đồng Tháp Mười",
                        "Viết: Viết chương trình hoạt động (Bài viết số 1)"
                    ]
                },
                {
                    "group": "Tuần 26",
                    "items": [
                        "Đọc:Xuồng ba lá quê tôi",
                        "Luyện từ và câu:Luyện tập về liên kết cấu trong đoạn văn viết",
                        "Viết: Đánh giá, chỉnh sửa chương trinh hoạt động",
                        "Đọc: Về thăm Đất Mũi",
                        "Viết: Viết chương trinh hoạt động (Bài viết số 2)",
                        "Nói và nghe: Sản vật địa phương"
                    ]
                },
                {
                    "group": "Tuần 27",
                    "items": [
                        "Ôn tập: Ôn tập và đánh giá giữa HKII (Tiết 1-Tr.70)",
                        "Ôn tập: Ôn tập và đánh giá giữa HKII"
                    ]
                },
                {
                    "group": "Tuần 28",
                    "items": [
                        "Đọc: Nghìn năm văn hiến",
                        "Luyện từ và câu: Luyện tập về đại từ và kết từ",
                        "Viết: Tìm hiểu cách viết đoạn văn nêu ý kiến tán thành một sự việc, hiện tượng",
                        "Đọc: Người thầy của muôn đời",
                        "Viết: Tìm ý cho đoạn văn nêu ý kiến tán thành một | sự việc, hiện tượng"
                    ]
                },
                {
                    "group": "Tuần 29",
                    "items": [
                        "Đọc: Danh y Tuệ Tĩnh",
                        "Luyện từ và câu: Luyện tập về từ đồng nghĩa và từ đa nghĩa",
                        "Viết: Viết đoạn văn nêu ý kiến tán thành một sự việc, hiện tượng (Bài viết số 1)",
                        "Đọc: Cụ Đồ Chiểu",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn nêu ý kiến tán thành một sự việc, hiện tượng",
                        "Nói và nghe: Đền ơn đáp nghĩa"
                    ]
                },
                {
                    "group": "Tuần 30",
                    "items": [
                        "Đọc: Anh hùng Lao động Trần Đại Nghĩa",
                        "Viết: Viết đoạn văn nêu ý kiến tán thành một sự việc, hiện tượng (Bài viết số 2)",
                        "Đọc: Bộ đội về làng",
                        "Viết: Luyện viết đoạn văn thể hiện tình cảm, cảm xúc về một sự việc"
                    ]
                },
                {
                    "group": "Tuần 31",
                    "items": [
                        "Đọc: Về ngôi nhà đang xây",
                        "Luyện từ và câu: Viết hoa danh từ chung để thể hiện sự tôn trọng đặc biệt",
                        "Viết: Luyện tập lập dàn ý cho bài văn tả phong cảnh",
                        "Đọc: Việt Nam quê hương ta",
                        "Viết: Luyện viết bài văn tả phong cảnh",
                        "Nói và nghe: Di tích lịch sử"
                    ]
                },
                {
                    "group": "Tuần 32",
                    "items": [
                        "Đọc: Bài ca trái đất",
                        "Luyện từ và câu: Cách viết tên người và tên địa lí nước ngoài",
                        "Viết: Luyện tập lập dàn ý cho bài văn tả người",
                        "Đọc: Những con hạc giấy",
                        "Viết: Luyện viết bài văn tả người"
                    ]
                },
                {
                    "group": "Tuần 33",
                    "items": [
                        "Đọc: Một người hùng thầm lặng",
                        "Luyện từ và câu: Luyện tập vẽ dấu gạch ngang",
                        "Viết: Tìm hiểu cách viết đoạn văn nêu ý kiến phản đối một sự việc, hiện tượng",
                        "Đọc: Giờ Trái Đất",
                        "Viết: Tìm ý cho đoạn văn nêu ý kiến phản đối một sự việc, hiện tượng",
                        "Nói và nghe: Trải nghiệm ngày hè"
                    ]
                },
                {
                    "group": "Tuần 34",
                    "items": [
                        "Đọc: Điện thoại di động",
                        "Luyện từ và câu: Luyện tập về liên kết câu trong đoạn văn",
                        "Viết: Viết đoạn văn nêu ý kiến phản đối một sự việc, hiện tượng",
                        "Đọc: Thành phố thông minh Mát-xđa",
                        "Viết: Đánh giá, chỉnh sửa đoạn văn nêu ý kiến phản đối một sự việc, hiện tượng"
                    ]
                },
                {
                    "group": "Tuần 35",
                    "items": [
                        "Ôn tập: Ôn tập và đánh giá cuối HKII (Tiết 1-Tr.34)",
                        "Ôn tập: Ôn tập và đánh giá cuối HKII"
                    ]
                }
            ]
        }
    },
    "Tự nhiên và Xã hội": {
        "lessons": {
            "1": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Kể về gia đình",
                        "Ngôi nhà của em",
                        "Đồ dùng trong nhà",
                        "An toàn khi sử dụng đồ dùng trong nhà",
                        "Ôn tập chủ đề Gia đình",
                        "Lớp học của em",
                        "Cùng khám phá trường học",
                        "Cùng vui ở trường",
                        "Ôn tập chủ đề Trường học",
                        "Cùng khám phá quang cảnh xung quanh",
                        "Con người nơi em sống",
                        "Vui đón Tết",
                        "An toàn trên đường",
                        "Ôn tập chủ đề Cộng đồng địa phương",
                        "Cây xung quanh em"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Chăm sóc và bảo vệ cây trồng",
                        "Con vật quanh em",
                        "Chăm sóc và bảo vệ vật nuôi",
                        "Ôn tập chủ đề Thực vật và Động vật",
                        "Cơ thể em",
                        "Các giác quan của cơ thể",
                        "Ăn, uống hằng ngày",
                        "Vận động và nghỉ ngơi",
                        "Tự bảo vệ mình",
                        "Ôn tập chủ đề Con người và sức khỏe",
                        "Cùng khám phá bầu trời",
                        "Thời tiết luôn thay đổi",
                        "Ôn tập chủ đề Trái đất và bầu trời"
                    ]
                }
            ],
            "2": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Các thế hệ trong gia đình",
                        "Bài 2: Nghề nghiệp của người lớn trong gia đình",
                        "Bài 3: Phòng tránh ngộ độc khi ở nhà",
                        "Bài 4: Giữ sạch nhà ở",
                        "Bài 5: Ôn tập chủ đề về gia đình",
                        "Bài 6: Chào đón ngày khai giảng",
                        "Bài 7: Ngày hội đọc sách của chúng em",
                        "Bài 8: An toàn khi ở trường",
                        "Bài 9: Giữ vệ sinh trường học",
                        "Bài 10: Ôn tập chủ đề Trường học",
                        "Bài 11: Hoạt động mua bán hàng hóa",
                        "Bài 12: Thực hành mua bán hàng hóa",
                        "Bài 13: Hoạt động giao thông",
                        "Bài 14: Cùng tham gia giao thông",
                        "Bài 15: Ôn tập chủ đề cộng đồng địa phương",
                        "Bài 16: Thực vật sống ở đâu?",
                        "Bài 17: Động vật sống ở đâu?"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 18: Cần làm gì để bảo vệ môi trường sống của động vật và thực vật?",
                        "Bài 19: Thực vật và động vật quanh em",
                        "Bài 20: Ôn tập chủ đề động vật và thực vật",
                        "Bài 21: Tìm hiểu cơ quan vận động",
                        "Bài 22: Chăm sóc, bảo vệ cơ quan vận động",
                        "Bài 23: Tìm hiểu cơ quan hô hấp",
                        "Bài 24: Chăm sóc, bảo vệ cơ quan hô hấp",
                        "Bài 25: Tìm hiểu cơ quan bài tiết nước tiểu",
                        "Bài 26: Chăm sóc, bảo vệ cơ quan bài tiết nước tiểu",
                        "Bài 27: Ôn tập chủ đề con người và sức khỏe",
                        "Bài 28: Các mùa trong năm",
                        "Bài 29: Một số thiên tai thường gặp",
                        "Bài 31: Ôn tập chủ đề Trái đất và bầu trời"
                    ]
                }
            ],
            "3": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Họ hàng và những ngày kỉ niệm của gia đình",
                        "Phòng tránh hỏa hoạn khi ở nhà",
                        "Vệ sinh xung quanh nhà",
                        "Ôn tập chủ đề gia đình",
                        "Hoạt động kết nối với cộng đồng",
                        "Truyền thống trường em",
                        "Giữ an toàn và vệ sinh ở trường",
                        "Ôn tập chủ đề trường học",
                        "Hoạt động sản xuất nông nghiệp",
                        "Hoạt động sản xuất thủ công và công nghiệp",
                        "Di tích lịch sử - văn hóa và cảnh quan thiên nhiên",
                        "i tích lịch sử - văn hóa và cảnh quan thiên nhiên",
                        "Ôn tập chủ đề Cộng đồng, địa phương",
                        "Một số bộ phận của thực vật",
                        "Chức năng một số bộ phận của thực vật",
                        "Một số bộ phận của động vật và chức năng của chúng"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Sử dụng hợp lý động vật và thực vật",
                        "Ôn tập chủ đề động vật và thực vật",
                        "Cơ quan tiêu hóa",
                        "Chăm sóc vầ bảo vệ cơ quan tiêu hóa",
                        "Cơ quan tuần hoàn",
                        "Chăm sóc và bảo vệ cơ quan tuần hoàn",
                        "Cơ quan thần kinh",
                        "Chăm sóc và bảo vệ cơ quan thần kinh",
                        "Thu thập thông tin về các chất và hoạt động có hại cho sức khỏe",
                        "Ôn tập chủ đề Con người và sức khỏe",
                        "Xác định các phương trong không gian",
                        "Trái Đất và các đới khí hậu",
                        "Bề mặt trái đất",
                        "Mặt Trời, Trái Đất, Mặt Trăng",
                        "Ôn tập chủ đề Trái đất và bầu trời",
                        "ÔT đánh giá CHKII",
                        "ÔT đánh giá cuối năm"
                    ]
                }
            ]
        }
    },
    "Đạo đức": {
        "lessons": {
            "1": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Em giữ sạch đôi tay",
                        "Em giữ sạch răng miệng",
                        "Em tắm gội sạch sẽ",
                        "Em giữ trang phục gọn gàng sạch sẽ",
                        "Gia đình của em",
                        "Lễ phép vâng lời ông bà,cha mẹ, anh chị",
                        "Quan tâm chăm sóc ông bà",
                        "Quan tâm chăm sóc cha mẹ",
                        "Chăm sóc , giúp đỡ em nhỏ",
                        "Đi học đúng giờ",
                        "Học bài và làm bài đầy đủ",
                        "Giữ trật tự trong trường lớp",
                        "Giữ gìn tài của trường lớp",
                        "Giữ gìn vệ sinh trường lớp",
                        "Gòn gàng ngăn nắp",
                        "Học tập sinh hoạt đúng giờ",
                        "Ôn tập-đánh giá"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Tự giác học tập",
                        "Tự giác tham gia các hoạt động của trường",
                        "Tự giác làm việc ở nhà",
                        "Không nói dối",
                        "Không tự ý lấy và sử dụng đồ của người khác",
                        "Nhặt được của rơi trả người đánh mất",
                        "Biết nhận lỗi",
                        "Thực hành năng giữa kì",
                        "Phòng tránh tai nạn giao thông",
                        "Phòng tránh đuối nước",
                        "Phòng tránh bỏng",
                        "Phòng tránh thương tích do bị ngã",
                        "Phòng tránh điện giật",
                        "Phòng tránh ngộ độc thực phẩm",
                        "Phòng tránh xâm hại"
                    ]
                }
            ],
            "2": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Vẻ đẹp quê hương em",
                        "Em yêu quê hương",
                        "Kính trọng thầy giáo, cô giáo",
                        "Yêu quý bạn bè",
                        "Quý trọng thời gian",
                        "Nhận lỗi và sửa lỗi",
                        "Bảo quản đồ dùng cá nhân",
                        "Bảo quản đồ dùng gia đình"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Cảm xúc của em",
                        "Kiềm chế cảm xúc tiêu cực",
                        "Tìm kiếm sự hỗ trợ khi ở nhà",
                        "Tìm kiếm sự hỗ trợ khi ở trường",
                        "Ôn tập giữa học kì 2",
                        "Tìm kiếm sự hỗ trợ khi ở cộng đồng",
                        "Tìm hiểu quy định nơi công cộng",
                        "Em tuân thủ quy định nơi công cộng"
                    ]
                }
            ],
            "3": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Chào cờ và hát Quốc ca",
                        "Tự hào Tổ quốc Việt Nam",
                        "Quan tâm hàng xóm láng giềng",
                        "Thực hành giữa học kì I",
                        "Ham học hỏi",
                        "Giữ lời hứa",
                        "Thực hành rèn kĩ năng",
                        "Tích cực hoàn thành nhiệm vụ"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Khám phá bản thân",
                        "Xử lý bất hòa với bạn bè",
                        "Đi bộ an toàn",
                        "An toàn khi tham gia các phương tiện giao thông",
                        "Thực hành rèn kĩ năng CHKII"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Biết ơn người lao động",
                        "Bài 2: Cảm thông, giúp đỡ người gặp khó khăn",
                        "Bài 3: Yêu lao động",
                        "Bài 4: Tôn trọng tài sản của người khác",
                        "Bài 5: Bảo vệ của công"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 6: Thiết lập quan hệ bạn bè",
                        "Bài 7: Duy trì quan hệ bạn bè",
                        "Thực hành kỹ năng giữa học kỳ II",
                        "Bài 8: Quý trọng đồng tiền",
                        "Bài 9: Quyền và bổn phận của trẻ em",
                        "Thực hành kỹ năng cuối học kỳ II"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1. Biết ơn những người có công với quê hương, đất nước",
                        "Bài 2. Tôn trọng sự khác biệt của người khác",
                        "Bài 3. Vượt qua khó khăn",
                        "Ôn tập tổng hợp giữa học kì I",
                        "Bài 4. Bảo vệ cái đúng cái tốt",
                        "Bài 5. Bảo vệ môi trường sống",
                        "Ôn tập tổng hợp cuối học kì I"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 6. Lập kế hoạch cá nhân",
                        "Bài 7. Phòng tránh xâm hại",
                        "Ôn tập tổng hợp giữa học kì II",
                        "Bài 8. Sử dụng tiền hợp lí",
                        "Ôn tập tổng hợp cuối năm"
                    ]
                }
            ]
        }
    },
    "Giáo dục thể chất": {
        "lessons": {
            "2": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Giới thiệu nội dung, chương trình học",
                        "Chuyển đội hình hàng dọc thành đội hình vòng tròn và ngược lại",
                        "Chuyển đội hình hàng ngang thành đội hình vòng tròn và ngược lại",
                        "Giậm chân tại chỗ, đứng lại",
                        "Động tác vươn thở, động tác tay",
                        "Động tác chân, động tác lườn, động tác bụng",
                        "Động tác phối hợp, động tác nhảy, động tác điều hòa",
                        "Bài tập di chuyển theo vạch kẻ thẳng",
                        "Bài tập phối hợp di chuyển vòng trái, vòng phải",
                        "Bài: ôn bài tập thể dục, giậm chân tại chỗ"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài tập phối hợp di chuyển nhanh dần theo vạch kẻ thẳng",
                        "Bài tập phối hợp di chuyển nhanh dần theo vạch kẻ sang trái và sang phải",
                        "Các động tác quỳ, ngồi cơ bản",
                        "Bài tập phối hợp các tư thế quỳ, ngồi cơ bản",
                        "Động tác di chuyển không bóng",
                        "Động tác dẫn bóng",
                        "Động tác tung - bắt bóng bằng hai tay",
                        "Động tác ném rổ hai tay trước ngực",
                        "Bài 4: Động tác ném rổ hai tay trước ngực",
                        "Môn bóng rổ"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Đi đều vòng bên phải",
                        "Bài 2: Đi đều vòng bên trái",
                        "Bài 3: Đi đều vòng sau",
                        "Bài 1:Động tác vươn thở, động tác tay , chân với vòng",
                        "Bài 2 : Động động tác lườn, động tác lưng bụng, động tác toàn thân với vòng",
                        "Bài 3: Động tác động tác nhảy và động tác điều hòa với vòng",
                        "Hoàn thiện bài thể dục với nhạc",
                        "Bài 1: Bài tập rèn luyện kĩ năng thăng bằng",
                        "Bài 2: Bài tập rèn luyện kĩ năng bật xa"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 3: Bài tập rèn luyện kĩ năng bật cao",
                        "Bài 4: Nhảy dây",
                        "Bài 1: Các bài tập làm tăng khả năng điều khiển bóng",
                        "Bài 2: Động tác tại chỗ dẫn bóng theo hình chữ V, dẫn bóng vượt chướng ngại vật",
                        "Bài 3: Động tác chuyền, bắt bóng bằng hai tay trước ngực",
                        "Bài 4: Động tác ném bóng vào rổ một tay trên vai"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Bài tập phối hợp ĐHĐN",
                        "Bài 1: Bài tập phối hợp đội hình dội ngũ",
                        "Bài 2: Bài tập phối hợp biến đổi đội hình",
                        "Bài 3: Bài tập phối hợp đi đều vòng các hướng",
                        "Bài 1: Động tác vươn thở, động tác tay, động tác chân với gậy",
                        "Bài 2: Động tác bụng, động tác vặn mình, động tác toàn thân với gậy",
                        "Bài 3: Động tác nhảy, Động tác điều hòa với gậy",
                        "Bài 1: Bài tập rèn luyện kĩ năng lăn",
                        "Bài 2: Bài tập rèn luyện kĩ năng lộn xuôi",
                        "Ôn tập và đánh giá cuối học kỳ I"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 3: Bài tập rèn luyện kĩ năng leo",
                        "Bài 4: Bài tập rèn luyện kỹ năng trèo",
                        "Bài 1: Dẫn bóng thay đổi tốc độ, dẫn bóng theo đường vòng",
                        "Bài 2: Động tác chuyền, bắt bóng bằng hai tay trên cao",
                        "Bài 3: Động tác hai bước ném rổ bằng một tay trên vai",
                        "Ôn tập và đánh giá cuối năm"
                    ]
                }
            ]
        }
    },
    "Âm nhạc": {
        "lessons": {
            "1": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Thường thức âm nhạc: Âm thanh kì diệu",
                        "Hát: Vào rừng hoa",
                        "Đọc nhạc bậc thang Đồ- rê- mi",
                        "Hát Tổ quốc ta",
                        "Nhạc cụ: Trống con",
                        "Nghe nhạc: Bài hát Quốc ca",
                        "Hát: lớp 1 thân yêu",
                        "Đọc nhạc: Ban nhạc Đô –Rê- Mi",
                        "Nghe nhạc Những bông hoa những bài ca",
                        "Hát: Chào người bạn mới đến",
                        "Thường thức âm nhạc. Trống cái",
                        "Nghe nhạc: vũ khúc Thiên nga trích Vỡ Ba lê hồ thiên nga",
                        "Ôn tập và đánh giá cuối học kì 1",
                        "Hát: Xúc xắc xúc xẻ"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Đọc nhạc: những người bạn của Đô –Rê- Mi",
                        "Thường thức âm nhạc: Nhạc sĩ Vôn- gang a-ma- đớt Mô-da",
                        "Hát: Gà gáy",
                        "Nhạc cụ Thanh phách",
                        "Thường thức âm nhạc: Câu chuyện về thanh phách",
                        "Nghe nhạc: Lí cây bông",
                        "Hát: Cây gia đình",
                        "Hát cùng Đô-rê -mi –pha- son",
                        "Nghe nhạc: Bài hát Con chim vành khuyên",
                        "Hát: Ngôi sao lấp lánh",
                        "Nhạc cụ: Trai-en-cô (triangle)",
                        "Ôn tập cuối năm"
                    ]
                }
            ],
            "2": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Hát: Dàn nhạc trong vườn",
                        "Đọc nhạc Bài số 1",
                        "Hát: Con chim chích chòe",
                        "Thường thức âm nhạc: Đàn bầu Việt Nam",
                        "Hát: Học sinh lớp 2 chăm ngoan",
                        "Đọc nhạc: Bài số 2",
                        "Hát: Chú chim nhỏ dễ thương",
                        "Nhạc cụ",
                        "Ôn tập cuối học kì I"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Hát: Hoa lá mùa xuân",
                        "Đọc nhạc: Bài số 3",
                        "Hát: Mẹ ơi có biết",
                        "Nhạc cụ ma-ra-cát (maracas)",
                        "Hát: Trang trại vui vẻ",
                        "Đọc nhạc: Bài số 4",
                        "Nghe nhạc: Vũ khúc đàn gà con",
                        "Hát: Ngày hè vui",
                        "Ôn tập cuối năm"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Lý thuyết âm nhạc: Một số kí hiệu ghi nhạc",
                        "Đọc nhạc: Bài số 1",
                        "Hát: Chuông gió leng keng",
                        "Thường thức âm nhạc: Hình thức biểu diễn trong ca hát",
                        "Hát: Chim sáo",
                        "Nhạc cụ: Thể hiện nhạc cụ gõ hoặc nhạc cụ giai điệu",
                        "Thường thức âm nhạc: Giới thiệu đàn tranh",
                        "Nghe nhạc: Lý ngựa ô",
                        "Lý thuyết âm nhạc: Giới thiệu các hình nốt",
                        "Đọc nhạc: Bài số 2",
                        "Hát: Nếu em là…",
                        "Nghe nhạc: Điều mong ước tặng thầy",
                        "Hát: Tết là Tết",
                        "Thường thức âm nhạc: Pi-tơ và chó sói"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Lí thuyết âm nhạc: Dấu lặng",
                        "Đọc nhạc: Bài số 3",
                        "Hát: Hạt mưa kể chuyện",
                        "Nghe nhạc: Không gian xanh",
                        "Hát: Tình bạn tuổi thơ",
                        "Nhạc cụ: Thể hiện nhạc cụ gõ hoặc nhạc cụ giai điệu",
                        "Thường thức âm nhạc: Nhạc sĩ Lưu Hữu Phước và bài hát Reo vang bình minh",
                        "Lý thuyết âm nhạc: Ôn tập",
                        "Đọc nhạc: Bài số 4",
                        "Hát: Miền quê em",
                        "Thường thức âm nhạc: Kèn trôm-pét",
                        "Nghe nhạc: Khúc nhạc mở đầu",
                        "Hát: Em yêu mùa quê hương em",
                        "Nghe nhạc: Khúc ca vào hè"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Đọc nhạc: Bài số 1",
                        "Hát: Chim sơn ca",
                        "Thường thức Âm nhạc: Một số hình thức biểu diễn nhạc cụ",
                        "Hát: Lí đất giồng",
                        "Thường thức âm nhạc: Đàn nhị",
                        "Đọc nhạc: Bài số 2",
                        "Hát: Bay vào tương lai",
                        "Hát : Duyên dáng mùa xuân",
                        "Thường thức Âm nhạc: Câu chuyện về bản xô-nát Ánh trăng",
                        "Ôn tập cuối học kì I",
                        "Đọc nhạc: Bài số 3"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Hát: Em đi giữa biển vàng",
                        "Thường thức âm nhạc: Nhạc sĩ Bùi Đình Thảo và bài hát Sách bút thân yêu ơi!",
                        "Hát: Tuổi hồng ơi",
                        "Nghe nhạc: Ngôi sao sáng",
                        "Đọc nhạc: Bài số 4",
                        "Hát: Đất nước tươi đẹp sao",
                        "Thường thức âm nhạc: Giới thiệu một số nhạc cụ gõ nước ngoài",
                        "Hát: Khúc ca hè về",
                        "Nghe nhạc: Khúc ca bốn mùa",
                        "Ôn tập cuối năm"
                    ]
                }
            ]
        }
    },
    "Mĩ thuật": {
        "lessons": {
            "2": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Mĩ thuật trong cuộc sống",
                        "Sự thú vị của nét",
                        "Sự kết hợp của các hình cơ bản",
                        "Những mảng màu yêu thích",
                        "Sự kết hợp thú vị của khối",
                        "Sắc màu thiên nhiên",
                        "Gương mặt thân quen"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bữa cơm gia đình",
                        "Thầy cô của em",
                        "Đồ chơi từ tạo hình con vật"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Tranh xé dán giấy màu",
                        "Bài 2: Phong cảnh quê em",
                        "Bài 1: Tranh vẽ với các hình nối tiếp nhau",
                        "Bài 2: Không gian trong thư viện",
                        "Bài 3:Tranh chân dung nhân vật",
                        "Bài 1: Sản phẩm mĩ thuật với các lớp cảnh",
                        "Bài 2: Tranh chấm màu",
                        "Bài 3: Tạo hình động vật từ vật liệu đã qua sử dụng",
                        "Bài 4: Mô hình khu bảo tồn thiên nhiên"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 1: Tranh vẽ về biển đảo Việt Nam",
                        "Bài 2: Nhân vật với trang phục dân tộc",
                        "Bài 3: Món ăn truyền thống",
                        "Bài 1: Tạo hình của nhà Rông",
                        "Bài 2: Hoạt cảnh với nhân vật 3D",
                        "Bài 3: Tranh vẽ hoạt động vì cộng đồng",
                        "Bài 1: Đồ gia dụng quen thuộc",
                        "Bài 2: Hình in với giấy gói quà",
                        "Mô hình bài học từ những mảnh ghép"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Yếu tố tạo hình trong thực hành, sáng tạo theo chú đề",
                        "Hình tượng anh hùng dân tộc trong mĩ thuật tạo hình Việt Nam",
                        "Gia đình",
                        "Những hoạt động ở trường em",
                        "Những việc làm bình dị mà cao quý trong cuộc sống"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Cảnh sắc quê hương",
                        "Việt Nam đất nước con người",
                        "Vì một thế giới hoà bình"
                    ]
                }
            ]
        }
    },
    "Hoạt động trải nghiệm": {
        "lessons": {
            "1": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Làm quen với bạn mới",
                        "Bài 2: Những việc nên làm trong giờ học, giờ chơi",
                        "Bài 3: Cảm xúc của em",
                        "Bài 4: Yêu thương con người",
                        "Bài 5: Thân thiện với bạn bè",
                        "Bài 6: Thực hiện Năm điều Bác Hồ dạy",
                        "Bài 7: Kính yêu thầy cô",
                        "Bài 8: An toàn khi vui chơi",
                        "Bài 9: Phòng tránh bị bắt nạt",
                        "Bài 10: Sử dụng đồ dùng an toàn trong gia đình",
                        "Bài 11: Chân dung của em",
                        "Bài 12: Giữ vệ sinh cá nhân"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 13: Ăn uống hợp lí",
                        "Bài 14: Sử dụng trang phục hằng ngày",
                        "Bài 15: Sắp xếp nhà cửa gọn gàng đón Tết",
                        "Bài 16: Ứng xử khi được nhận quà ngày Tết",
                        "Bài 17: Hàng xóm nhà em",
                        "Bài 18: Em tham gia các hoạt động xã hội",
                        "Bài 19: Thiên nhiên tươi đẹp quê em",
                        "Bài 20: Em bảo vệ cảnh quan thiên nhiên",
                        "Bài 21: Giữ gìn môi trường sạch, đẹp"
                    ]
                }
            ],
            "2": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Hình ảnh của em",
                        "Nụ cười thân thiện",
                        "Luyện tay cho khéo",
                        "Tay khéo, tay đảm",
                        "Vui trung thu",
                        "Góc học tập của em",
                        "Gọn gàng ngăn nắp",
                        "Quý trọng đồng tiền",
                        "Có bạn thật vui",
                        "Tìm sự trợ giúp để giữ gìn tình bạn",
                        "Trường học hạnh phúc",
                        "Biết ơn thầy cô",
                        "Em tự làm lấy việc của mình",
                        "Nghĩ nhanh, làm giỏi",
                        "Việc của mình không cần ai nhắc",
                        "Lựa chọn trang phục",
                        "Hành trang lên đường",
                        "Người trong một nhà"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Tết nguyên đán",
                        "Ngày đáng nhớ của gia đình",
                        "Tự chăm sóc sức khỏe bản thân",
                        "Những vật dụng bảo vệ em",
                        "Câu chuyện lạc đường",
                        "Phòng tránh bị bắt cóc",
                        "Những người bạn hàng xóm",
                        "Tôi luôn bên bạn",
                        "Chia sẻ khó khăn với người khuyết tật",
                        "Cảnh đẹp quê em",
                        "Bảo vệ cảnh quan quê em",
                        "Giữ gìn vệ sinh môi trường",
                        "Lớp học xanh",
                        "Nghề của mẹ, nghề của cha",
                        "Nghề nào tính nấy",
                        "Lao động an toàn",
                        "Đón mùa hè trải nghiệm",
                        "Tên bài"
                    ]
                }
            ],
            "3": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Chân dung em",
                        "Sở thích của em",
                        "Ngôi sao của tôi, ngôi sao của bạn",
                        "Đọc sách theo sở thích",
                        "Thời gian biểu của em",
                        "Cuốn sổ nhắc việc",
                        "Ứng xử với đồ cũ",
                        "Người tiêu dùng thông minh",
                        "Lớp học của em",
                        "Bảo vệ tình bạn",
                        "Phấn đấu trở thành đội viên",
                        "Thầy cô trong mắt em",
                        "Tự sắp xếp đồ dùng ngăn nắp",
                        "Góc học tập đáng yêu",
                        "Nhà là tổ ấm",
                        "Nhà sạch thì mát",
                        "Đồ dùng của người thân",
                        "Lá thư tri ân"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Lao động và thu nhập gia đình",
                        "Tiết kiệm điện nước trong gia đình",
                        "Bếp nhà em",
                        "Câu chuyện lạc đường",
                        "Phòng tránh bị bắt cóc",
                        "Những người bạn hàng xóm",
                        "Tôi luôn bên bạn",
                        "Chia sẻ khó khăn với người khuyết tật",
                        "Cảnh đẹp quê em",
                        "Bảo vệ cảnh quan quê em",
                        "Giữ gìn vệ sinh môi trường",
                        "Lớp học xanh",
                        "Nghề của mẹ, nghề của cha",
                        "Nghề nào tính nấy",
                        "Lao động an toàn",
                        "Đón mùa hè trải nghiệm"
                    ]
                }
            ],
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Em tự hào về bản thân",
                        "Những việc làm đáng tự hào của bản thân",
                        "Khả năng điều chỉnh cảm xúc",
                        "Suy nghĩ tích cực",
                        "Nền nếp sinh hoạt",
                        "Kĩ năng đặc câu hỏi để tìm hiểu thông tin",
                        "Phân loại và sắp xếp hoạt động cá nhân",
                        "Nếp sống khoa học",
                        "Thực trạng vệ sinh trường - lớp",
                        "Giữ gìn trường học xanh, sạch đẹp",
                        "Tình bạn",
                        "Thông điệp yêu thương",
                        "Chủ động lập kế hoạch",
                        "Tự lực thực hiện nhiệm vụ ở trường",
                        "Tự lực thực hiện nhiệm vụ ở nhà",
                        "Gắn kết yêu thương",
                        "Đồng hành bên nhau"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Sử dụng tiền tiết kiệm cá nhân",
                        "Chi tiêu tiết kiệm trong gia đình",
                        "Hành vi xâm hại trẻ em",
                        "Hành vi xâm hại thân thể",
                        "Hành vi xâm hại tinh thần",
                        "Hành vi xâm hại tình dục",
                        "Kết nối những người sống quanh em",
                        "Đền ơn đáp nghĩa",
                        "Ứng xử có văn hoá",
                        "Xây dựng hành trình trải nghiệm",
                        "Cảnh quan thiên nhiên quê hương em",
                        "Khảo sát thực trạng của cảnh quan thiên nhiên",
                        "HĐGD theo chủ đề: Chăm sóc, bảo vệ cảnh quan thiên nhiên",
                        "HĐGD theo chủ đề: Nghề truyền thống",
                        "HĐGD theo chủ đề: Khéo tay, thạo việc",
                        "HĐGD theo chủ đề: Triển lãm theo dấu nghệ nhân",
                        "HĐGD theo chủ đề: Hồ sơ trải nghiệm"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Chúng mình đã lớn",
                        "Từng bước trưởng thành",
                        "Cân bằng cảm xúc",
                        "Thể hiện cảm xúc phù hợp",
                        "Các vấn đề nảy sinh trong mối quan hệ bạn bè và cách giải quyết",
                        "Những vấn đề nảy sinh giữa tình bạn trong học tập và rèn luyện",
                        "Giữ gìn tình bạn",
                        "Kế hoạch hoạt động \"Cùng làm nên kỉ niệm\"",
                        "Sự kiện về truyền thống tôn sư trọng đạo",
                        "Tâm sự thầy - trò",
                        "Vun đắp tình thầy trò",
                        "Chuẩn bị chào mừng ngày nhà giáo Việt Nam 20-11",
                        "Sổ tay ghi chép chi tiêu trong gia đình",
                        "Ý tưởng kinh doanh",
                        "Việc cần làm để thực hiện kế hoạch kinh doanh",
                        "Xây dựng kế hoạch kinh doanh",
                        "Trách nhiệm của em trong gia đình",
                        "Biết ơn người thân trong gia đình"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Gia đình là tổ ốm",
                        "Ngày cuối tuần vui vẻ, đầm ấm",
                        "Nhận diện các môi trường học tập mới",
                        "Các đức tính cần thiết trong môi trường học tập mới",
                        "Tự chủ và đảm bảo an toàn khi giao tiếp trên mạng",
                        "Nguyên nhân và cách phòng chống hoả hoạn",
                        "Tham gia lễ hội truyền thống địa phương",
                        "Tham gia hoạt động xã hội",
                        "Thân thiện với người xung quanh",
                        "Tự hào về cảnh quan thiên nhiên của quê hương, đất nước",
                        "Biện pháp bảo tồn cảnh quan thiên nhiên",
                        "Lập kế hoạch khảo sát thực trạng môi trường quanh em",
                        "Chung tay bảo vệ môi trường quanh ta",
                        "Nghề em mơ ước",
                        "An toàn nghề nghiệp",
                        "Mơ ước nghề nghiệp của em",
                        "Hồ sơ trải nghiệm"
                    ]
                }
            ]
        }
    },
    "Khoa học": {
        "lessons": {
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Tính chất của nước và nước với cuộc sống",
                        "Bài 2: Sự chuyển thể của nước và vòng tuần hoàn của nước trong tự nhiên",
                        "Bài 3: Sự ô nhiểm và bảo vệ nguồn nước, một số cách làm sạch nước",
                        "Bài 4: Không khí có ở đâu?, Thành phần và tính chất của không khí",
                        "Bài 5: Vai trò của không khí và bảo vệ bầu không khí trong lành",
                        "Bài 6: Gió, bão và phòng chống bão",
                        "Bài 7: Ôn tập chủ đề: Chất",
                        "Bài 8: Ánh sáng và sự truyền ánh sáng",
                        "Bài 9: Vai trò của ánh sáng",
                        "Bài 10: Âm thanh và sự truyền âm thanh",
                        "Bài 11: Âm thanh trong cuộc sống",
                        "Bài 12: Nhiệt độ và sự truyền nhiệt",
                        "Bài 13: Vật dẫn nhiệt tốt, vật dẫn nhiệt kém",
                        "Bài 14: Ôn tập chủ đề Năng lượng",
                        "Bài 15: Thực vật cần gì để sống?",
                        "Bài 16: Động vật cần gì để sống?",
                        "Ôn tập cuối học kì I"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 17: Chăm sóc cây trồng, vật nuôi",
                        "Bài 18: Ôn tập chủ đề Thực vật và động vật",
                        "Bài 19: Đặc điểm chung của nấm",
                        "Bài 20: Nấm ăn và nấm trong chế biến thực phẩm",
                        "Bài 21: Nấm gây hỏng thức ăn và nấm độc",
                        "Bài 22: Ôn tập chủ đề Nấm",
                        "Bài 23: Vai trò của chất dinh dưỡng đối với cơ thể",
                        "Bài 24: Chế độ ăn uống cân bằng",
                        "Bài 25: Một số bệnh liên quan đến dinh dưỡng",
                        "Bài 26: Thực phẩm an toàn",
                        "Bài 27: Phòng tránh đuối nước",
                        "Ôn tập chủ đề Con người và sức khỏe",
                        "Bài 29: Chuổi thức ăn trong tự nhiên",
                        "Bài 30: Vai trò của thực vật trong chuổi thức ăn",
                        "Bài 31: Ôn tập chủ đề Sinh vật và môi trường",
                        "Ôn tập cuối học kì II"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Thành phần và vai trò của đất đối với cây trồng",
                        "Bài 2: Ô nhiễm, xói mòn đất và bảo vệ môi trường đất",
                        "Bài 3: Hỗn hợp và dung dịch",
                        "Bài 4: Đặc điểm của chất ở trạng thái rắn, lỏng, khí. Sự biến đổi trạng thái của chất",
                        "Bài 5: Sự biến đổi hóa học của chất",
                        "Bài 6: Ôn tập chủ đề chất",
                        "Bài 7: Vai trò của năng lượng",
                        "Bài 8: Sử dụng năng lượng điện",
                        "Bài 9: Mạch điện đơn giản. Vật dẫn điện và vật cách điện",
                        "Ôn tập giữa HK1",
                        "Bài 10: Năng lượng chất đốt",
                        "Bài 11: Sử dụng năng lượng mặt trời, năng lượng gió, năng lượng nước chảy",
                        "Bài 12: Ôn tập chủ đề năng lượng",
                        "Bài 13: Sinh sản của thực vật có hoa",
                        "Bài 14: Sự phát triển của cây con",
                        "Bài 15: Sinh sản của động vật",
                        "Bài 16: Vòng đời và sự phát triển của động vật",
                        "Ôn tập cuối HK1"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 17: Ôn tập chủ đề thực vật và động vật",
                        "Bài 18: Vi khuẩn xung quanh chúng ta",
                        "Bài 19: Vi khuẩn có ích trong chế biến thực phẩm",
                        "Bài 20: Vi khuẩn gây bệnh ở người và cách phòng tránh",
                        "Bài 21: Ôn tập chủ đề vi khuẩn",
                        "Bài 22: Sự hình thành cơ thể người",
                        "Bài 23: Các giai đoạn phát triển chính của con người",
                        "Bài 24: Nam và nữ",
                        "Bài 25: Chăm sóc sức khỏe tuổi dậy thì",
                        "Ôn tập giữa HK2",
                        "Bài 26: Phòng tránh bị xâm hại",
                        "Bài 27: Ôn tập chủ đề: con người và sức khỏe",
                        "Bài 28: Chức năng của môi trường đối với sinh vật",
                        "Bài 29: Tác động của con người và một số biện pháp bảo vệ môi trường",
                        "Bài 30: Ôn tập chủ đề sinh vật và môi trường",
                        "Ôn tập cuối năm"
                    ]
                }
            ]
        }
    },
    "Lịch sử và Địa lí": {
        "lessons": {
            "4": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Làm quen với phương tiện học tập môn Lịch sử và Địa lý",
                        "Bài 2: Thiên nhiên và con người địa phương em",
                        "Bài 3: Lịch sử và văn hóa truyền thống địa phương em",
                        "Bài 4: Thiên nhiên vùng Trung du và miền núi phía Bắc",
                        "Bài 5: Dân cư và hoạt động sản xuất ở vùng Trung du và miền núi phía Bắc",
                        "Bài 6: Một số nét văn hóa ở vùng Trung du và miền núi phía Bắc",
                        "Bài 7: Đền Hùng và lễ giỗ Tổ Hùng Vương",
                        "Bài 8: Thiên nhiên vùng đồng bằng Bắc Bộ",
                        "Bài 9: Dân cư, hoạt động sản xuất ở vùng Đồng bằng Bắc Bộ",
                        "Bài 10: Một số nét văn hóa ở vùng đồng bằng Bắc Bộ",
                        "Bài 11: Sông Hồng và nền văn minh sông Hồng",
                        "Bài 12: Thăng Long – Hà Nội",
                        "Bài 13: Văn Miếu – Quốc Tử Giám",
                        "Bài 14: Ôn tập",
                        "Ôn tập học kỳ I",
                        "Bài 15: Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 16: Dân cư và hoạt động sản xuất ở vùng Bắc Trung Bộ và Nam Trung Bộ",
                        "Bài 17: Một số nét văn hóa ở vùng Bắc Trung Bộ và Nam Trung Bộ",
                        "Bài 18: Truyền thống yêu nước, cách mạng của đồng bào Bắc Trung Bộ và Nam Trung Bộ",
                        "Bài 19: Cố đô Huế",
                        "Bài 20: Phố cổ Hội An",
                        "Bài 21: Lễ hội Cồng chiêng Tây Nguyên (1 tiết)",
                        "Bài 22: Thiên nhiên vùng Nam Bộ",
                        "Bài 23: Dân cư và hoạt động sản xuất ở vùng Nam Bộ",
                        "Bài 24: Một số nét văn hóa và truyền thống yêu nước, cách mạng của đồng bào Nam Bộ",
                        "Bài 25: Thành phố Hồ Chí Minh",
                        "Bài 26: Địa đạo Củ Chi",
                        "Bài 27: Ôn tập",
                        "Ôn tập học kỳ II"
                    ]
                }
            ],
            "5": [
                {
                    "group": "Học kì 1",
                    "items": [
                        "Bài 1: Vị trí địa lí, lãnh thổ, đơn vị hành chính, Quốc kì, Quốc huy, Quốc ca",
                        "Bài 2: Thiên nhiên Việt Nam",
                        "Bài 3: Biển, đảo Việt Nam",
                        "Bài 4: Dân cư và dân tộc ở Việt Nam",
                        "Bài 5: Nhà nước Văn Lang, Nhà nước Âu Lạc",
                        "Bài 6: Vương quốc Phù Nam",
                        "Bài 7: Vương quốc Chăm-pa",
                        "Bài 8: Đấu tranh giành độc lập thời kì Bắc thuộc",
                        "Bài 9: Triều Lý và việc định đô ở Thăng Long",
                        "Bài 10: Triều Trần xây dựng đất nước và kháng chiến chống quân Mông – Nguyên xâm lược",
                        "Bài 11: Ôn tập",
                        "Bài 12: Khởi nghĩa Lam Sơn và Triều Hậu Lê",
                        "Bài 13: Triều Nguyễn",
                        "Ôn tập cuối kì I"
                    ]
                },
                {
                    "group": "Học kì 2",
                    "items": [
                        "Bài 14: Cách mạng tháng Tám năm 1945",
                        "Bài 15: Chiến dịch Điện Biên Phủ năm 1954",
                        "Bài 16: Chiến dịch Hồ Chí Minh năm 1975",
                        "Bài 17: Đất nước đổi mới",
                        "Bài 18: Nước Cộng hoà Nhân dân Trung Hoa",
                        "Bài 19: Cộng hoà Dân chủ Nhân dân Lào",
                        "Bài 20: Vương quốc Cam-pu-chia",
                        "Bài 21: Hiệp hội các quốc gia Đông Nam Á",
                        "Bài 22: Các châu lục và đại dương trên thế giới",
                        "Bài 23: Dân số và các chủng tộc trên thế giới",
                        "Bài 24: Văn minh Ai Cập",
                        "Bài 25: Văn minh Hy Lạp",
                        "Bài 26: Xây dựng thế giới xanh – sạch – đẹp",
                        "Bài 27: Xây dựng thế giới hoà bình",
                        "Bài 28: Ôn tập"
                    ]
                }
            ]
        }
    }
};

// ===== Các môn học theo từng lớp - bộ sách "Kết nối tri thức với cuộc sống" =====
/* ===== Bổ sung lớp 3: Âm nhạc, Mĩ thuật, Giáo dục thể chất (Kết nối tri thức). Thầy/cô sửa tại đây nếu trường xếp bài khác ===== */
CURRICULUM["Âm nhạc"].lessons["3"] = [
    { group: "Học kì 1", items: [
        "Hát: Múa lân", "Đọc nhạc: Bài số 1", "Thường thức âm nhạc: Dàn trống dân tộc",
        "Hát: Quốc ca Việt Nam", "Nghe nhạc: Ca ngợi Tổ quốc", "Nhạc cụ: Ma-ra-cát",
        "Hát: Vui đến trường", "Đọc nhạc: Bài số 2", "Nghe nhạc: Đi học",
        "Hát: Khúc nhạc trên nương xa", "Nhạc cụ: Thể hiện các hình tiết tấu bằng nhạc cụ gõ", "Nghe nhạc: Suối đàn T'rưng", "Thường thức âm nhạc: Những khúc hát ru"
    ]},
    { group: "Học kì 2", items: [
        "Hát: Đón xuân về", "Đọc nhạc: Bài số 3", "Thường thức âm nhạc: Giới thiệu đàn vi-ô-lông", "Nghe nhạc: Mùa xuân ơi",
        "Hát: Đẹp mãi tuổi thơ", "Nghe nhạc: Ước mơ hồng",
        "Hát: Con chim non", "Đọc nhạc: Bài số 4", "Nghe nhạc: Van-xơ Pha-vô-rít",
        "Hát: Hè về vui quá", "Thường thức âm nhạc: Cá heo với âm nhạc"
    ]}
];
CURRICULUM["Mĩ thuật"].lessons["3"] = [
    { group: "Học kì 1", items: [
        "Em yêu mĩ thuật", "Hoa văn trên trang phục của một số dân tộc", "Màu sắc em yêu", "Vẻ đẹp của khối",
        "Một số vật liệu sử dụng trong thực hành, sáng tạo mĩ thuật", "Biết ơn thầy cô"
    ]},
    { group: "Học kì 2", items: [
        "Cảnh vật quanh em", "Chân dung người thân trong gia đình", "Sinh hoạt trong gia đình", "An toàn giao thông"
    ]}
];
CURRICULUM["Mĩ thuật"].lessons["1"] = [
    { group: "Học kì 1", items: [
        "Mĩ thuật trong nhà trường", "Sáng tạo từ những chấm màu", "Nét vẽ của em",
        "Sáng tạo từ những hình cơ bản", "Màu cơ bản trong mĩ thuật"
    ] },
    { group: "Học kì 2", items: [
        "Sáng tạo từ những khối cơ bản", "Hoa quả", "Người thân của em", "Em là học sinh lớp 1"
    ] }
];
CURRICULUM["Giáo dục thể chất"].lessons["1"] = [
    { group: "Học kì 1", items: [
        "Tư thế đứng nghiêm, đứng nghỉ", "Tập hợp đội hình hàng dọc, dóng hàng, điểm số",
        "Tập hợp đội hình hàng ngang, dóng hàng, điểm số, dàn hàng, dồn hàng", "Động tác quay các hướng",
        "Động tác vươn thở, động tác tay", "Động tác chân, động tác vặn mình, động tác bụng",
        "Động tác phối hợp, động tác điều hòa"
    ] },
    { group: "Học kì 2", items: [
        "Vận động của đầu, cổ", "Vận động của tay", "Vận động của chân", "Vận động phối hợp của cơ thể",
        "Bóng rổ: Làm quen với bóng", "Bóng rổ: Động tác di chuyển không bóng",
        "Bóng rổ: Động tác dẫn bóng", "Bóng rổ: Động tác ném rổ hai tay trước ngực"
    ] }
];
CURRICULUM["Giáo dục thể chất"].lessons["3"] = [
    { group: "Học kì 1", items: [
        "Biến đổi đội hình từ một hàng dọc thành hai, ba hàng dọc và ngược lại",
        "Biến đổi đội hình từ một hàng ngang thành hai, ba hàng ngang và ngược lại",
        "Biến đổi đội hình từ một vòng tròn thành hai vòng tròn và ngược lại",
        "Động tác đi đều, đứng lại",
        "Bài thể dục: động tác vươn thở, động tác tay",
        "Bài thể dục: động tác chân, lườn, bụng",
        "Bài thể dục: động tác phối hợp, nhảy, điều hòa",
        "Di chuyển vượt chướng ngại vật trên đường thẳng",
        "Di chuyển vượt chướng ngại vật trên đường gấp khúc"
    ]},
    { group: "Học kì 2", items: [
        "Di chuyển vượt chướng ngại vật trên địa hình",
        "Tại chỗ tung - bắt bóng bằng hai tay",
        "Di chuyển tung - bắt bóng bằng hai tay",
        "Bóng rổ: bài tập bổ trợ với bóng",
        "Bóng rổ: dẫn bóng theo hướng thẳng, dẫn bóng đổi hướng",
        "Bóng rổ: chuyền bóng bằng hai tay trước ngực",
        "Bóng rổ: phối hợp dẫn bóng - ném rổ bằng hai tay trước ngực",
        "Bơi: đạp đáy bể nhô đầu kết hợp thở trong nước",
        "Bơi: khua tay trong nước",
        "Bơi: đập chân trong nước",
        "Bơi: đập chân, khua tay di chuyển trong nước"
    ]}
];

const SUBJECT_KNTT = "Môn học theo sách KNTT (Lớp 1-5)";
const SUBJECTS_BY_GRADE = {
    "1": ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm", "Tin học", "Tiếng Anh"],
    "2": ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm", "Tin học", "Tiếng Anh"],
    "3": ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm", "Tin học", "Công nghệ", "Tiếng Anh"],
    "4": ["Tiếng Việt", "Toán", "Khoa học", "Lịch sử và Địa lí", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm", "Tin học", "Công nghệ", "Tiếng Anh"],
    "5": ["Tiếng Việt", "Toán", "Khoa học", "Lịch sử và Địa lí", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm", "Tin học", "Công nghệ", "Tiếng Anh"]
};

// Đặc trưng từng môn (dùng để nhận xét đúng trọng tâm). Tin học và Công nghệ có sẵn trong CURRICULUM.
const SUBJECT_FOCUS = {
    "Tiếng Việt": "đọc đúng và đọc hiểu, viết chính tả, viết câu và đoạn văn, nghe và nói, vốn từ, sự chủ động và tự tin khi phát biểu",
    "Toán": "tính toán (số và phép tính), nhận biết hình học và đo lường, giải bài toán có lời văn, tư duy suy luận, cẩn thận khi làm bài",
    "Tự nhiên và Xã hội": "quan sát và nhận biết về gia đình, trường học, cộng đồng, thực vật, động vật, cơ thể và sức khỏe, vận dụng vào cuộc sống hằng ngày",
    "Khoa học": "tìm hiểu hiện tượng tự nhiên (chất, năng lượng, thực vật, động vật, con người và sức khỏe), quan sát, thí nghiệm, giải thích và vận dụng vào thực tế",
    "Lịch sử và Địa lí": "nhận biết sự kiện, nhân vật, địa danh, đọc bản đồ và lược đồ, tìm hiểu quê hương đất nước, liên hệ với thực tế",
    "Đạo đức": "nhận biết và thực hiện chuẩn mực hành vi trong học tập, sinh hoạt, ứng xử với bạn bè, thầy cô, gia đình, các phẩm chất yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm",
    "Giáo dục thể chất": "tham gia tập luyện tích cực, thực hiện đúng động tác và kĩ năng vận động, tuân thủ luật chơi, rèn luyện sức khỏe, an toàn khi tập luyện",
    "Âm nhạc": "hát đúng giai điệu và lời ca, nghe và cảm nhận âm nhạc, giữ nhịp, sử dụng nhạc cụ, tự tin khi biểu diễn",
    "Mĩ thuật": "quan sát và cảm nhận, tạo hình, sử dụng màu sắc và vật liệu, bố cục sản phẩm, sự sáng tạo và hoàn thành sản phẩm",
    "Hoạt động trải nghiệm": "tham gia hoạt động tập thể, kĩ năng sống, tự chăm sóc bản thân, giao tiếp và hợp tác, ý thức tổ chức và trách nhiệm",
    "Tiếng Anh": "nghe, nói, đọc, viết, từ vựng và mẫu câu, giao tiếp đơn giản, sự tự tin khi sử dụng tiếng Anh"
};
function getFocus(subject) {
    return (CURRICULUM[subject] && CURRICULUM[subject].focus) || SUBJECT_FOCUS[subject] || "";
}
// Danh sách bài học (nếu có) của một môn ở một lớp
// Nhóm theo "Tuần N" hoặc "Học kì N" được gom thành 2 phần: tuần 1-18 là học kì I, tuần 19 trở đi là học kì II
function getLessonGroups(subject, grade) {
    const groups = (CURRICULUM[subject] && CURRICULUM[subject].lessons && CURRICULUM[subject].lessons[grade]) || [];
    const terms = [[], []], others = [];
    groups.forEach(g => {
        const week = g.group.match(/^Tuần\s*(\d+)/i), term = g.group.match(/^Học k[ìỳ]\s*(\d)/i);
        if (!week && !term) { others.push(g); return; }
        const i = week ? (Number(week[1]) <= 18 ? 0 : 1) : (term[1] === '1' ? 0 : 1);
        g.items.forEach(item => { if (terms[i].indexOf(item) === -1) terms[i].push(item); });
    });
    return ['Cuối học kì I', 'Cuối học kì II']
        .map((name, i) => ({ group: name, items: terms[i] }))
        .filter(g => g.items.length > 0)
        .concat(others);
}

// Logo (nhúng sẵn trong script, không cần file ngoài)
const LOGO_DATA = 'data:image/png;base64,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';

function isSubjectWithGrade(category) {
    return category === SUBJECT_KNTT;
}

// Các bài đã tick
function getSelectedLessons() {
    return Array.from(document.querySelectorAll('#ai-lessons input.ai-lesson:checked')).map(c => c.value);
}


/* ============================== CẦU NỐI GIỮA 2 TRANG (SMAS <-> GEMINI) ============================== */
const IS_GEMINI = location.hostname.indexOf('gemini.google.com') !== -1;
const HAS_GM = (typeof GM_getValue === 'function' && typeof GM_setValue === 'function');

// Kho dữ liệu dùng chung của Tampermonkey: cả trang SMAS và trang Gemini đọc/ghi được
const bus = {
    get(k, d) { try { return GM_getValue(k, d === undefined ? '' : d); } catch (e) { return d === undefined ? '' : d; } },
    set(k, v) { try { GM_setValue(k, v); } catch (e) {} },
    del(k) { try { GM_deleteValue(k); } catch (e) { bus.set(k, ''); } },
    on(k, cb) { try { if (typeof GM_addValueChangeListener === 'function') GM_addValueChangeListener(k, (n, o, v) => cb(v)); } catch (e) {} }
};

// Gán HTML, vẫn chạy được nếu trang bật Trusted Types
function setHTML(el, html) {
    try { el.innerHTML = html; return; } catch (e) {}
    try {
        const pol = window.trustedTypes.createPolicy('aismas' + Date.now(), { createHTML: x => x });
        el.innerHTML = pol.createHTML(html);
    } catch (e2) { throw e2; }
}
function showFatal(e) {
    console.error('[AI SMAS] lỗi:', e);
    try {
        if (document.getElementById('ai-smas-fatal')) return;
        const d = document.createElement('div');
        d.id = 'ai-smas-fatal';
        d.style = 'position:fixed; top:60px; right:15px; z-index:2147483647; background:#dc3545; color:#fff; padding:6px 10px; border-radius:6px; font:12px Arial; max-width:260px;';
        d.textContent = 'AI SMAS lỗi: ' + ((e && e.message) || e);
        document.body.appendChild(d);
    } catch (_) {}
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
let miniTimer = null;
function setStatus(msg) {
    const el = document.getElementById('ai-stt');
    if (el) el.innerText = msg;
    const step = document.getElementById('ai-busy-step');
    if (step) step.textContent = msg.replace(/^(⏳|✍️)\s*/, '');
    // Khi bảng đang thu gọn thì hiện trạng thái ở khung nhỏ dưới logo
    const mini = document.getElementById('ai-mini');
    const panel = document.getElementById('ai-smas-panel');
    if (mini && panel) {
        if (panel.style.display === 'none') {
            mini.innerText = msg;
            mini.style.display = 'block';
            clearTimeout(miniTimer);
            if (msg.indexOf('HOÀN THÀNH') !== -1 || msg.indexOf('✅ Đã ghi') === 0) miniTimer = setTimeout(() => { mini.style.display = 'none'; }, 3000);
        } else {
            mini.style.display = 'none';
        }
    }
}
function cleanLine(l) { return l.replace(/\*\*/g, '').replace(/^[\s*\-•>#\d.)]+/, '').trim(); }
function isEmLine(l) { return l.toLowerCase().startsWith("em"); }
function extractEmLines(text) { return text.split('\n').map(cleanLine).filter(isEmLine); }

async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style = 'position:fixed; top:0; left:0; opacity:0;';
        document.body.appendChild(ta);
        ta.focus(); ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    } catch (e) { return false; }
}

/* ============================== LẤY MỨC ĐẠT TỪ SMAS ============================== */
function collectData(category, mode) {
    const allRows = Array.from(document.querySelectorAll('tr')).filter(r => r.querySelector('td') && r.getClientRects().length > 0);
    let dataForAI = [];

    allRows.forEach((row, rowIndex) => {
        const cells = row.querySelectorAll('td');
        if (cells.length < 5 || getComputedStyle(cells[1]).color === 'rgb(255, 0, 0)') return;

        let rowInfo = "";
        if (category === "Phẩm chất") {
            const pcCols = (mode === 'GK') ? [2, 3, 4, 5, 6] : [8, 9, 10, 11, 12];
            const pcNames = ["Yêu nước", "Nhân ái", "Chăm chỉ", "Trung thực", "Trách nhiệm"];
            let ratings = [];
            pcCols.forEach((colIdx, i) => {
                const val = cells[colIdx]?.querySelector('input')?.value.toUpperCase();
                if (val && ["T", "H", "Đ", "C"].includes(val)) ratings.push(`${pcNames[i]}:${val}`);
            });
            if (ratings.length > 0) rowInfo = `HS${dataForAI.length + 1}: (${ratings.join(', ')})`;
        }
        else if (category === "Năng lực chung") {
            const nlCols = (mode === 'GK') ? [2, 3, 4] : [6, 7, 8];
            const nlNames = ["Tự chủ và tự học", "Giao tiếp và hợp tác", "Giải quyết vấn đề và sáng tạo"];
            let ratings = [];
            nlCols.forEach((colIdx, i) => {
                const val = cells[colIdx]?.querySelector('input')?.value.toUpperCase();
                if (val && ["T", "H", "Đ", "C"].includes(val)) ratings.push(`${nlNames[i]}:${val}`);
            });
            if (ratings.length > 0) rowInfo = `HS${dataForAI.length + 1}: (${ratings.join(', ')})`;
        }
        else if (category.includes("Năng lực đặc thù")) {
            const isLop12 = category.includes("1,2");
            const isLop345 = category.includes("3,4,5");
            let nldtCols = [];
            let nldtNames = [];
            if (isLop12) {
                nldtCols = (mode === 'GK') ? [2, 3, 4, 5, 6] : [8, 9, 10, 11, 12];
                nldtNames = ["Ngôn ngữ", "Tính toán", "Khoa học", "Thẩm mỹ", "Thể chất"];
            } else if (isLop345) {
                nldtCols = (mode === 'GK') ? [2, 3, 4, 5, 6, 7, 8] : [10, 11, 12, 13, 14, 15, 16];
                nldtNames = ["Ngôn ngữ", "Tính toán", "Khoa học", "Công nghệ", "Tin học", "Thẩm mỹ", "Thể chất"];
            }
            let ratings = [];
            nldtCols.forEach((colIdx, i) => {
                const val = cells[colIdx]?.querySelector('input')?.value.toUpperCase();
                if (val && ["T", "H", "Đ", "C"].includes(val)) ratings.push(`${nldtNames[i]}:${val}`);
            });
            if (ratings.length > 0) rowInfo = `HS${dataForAI.length + 1}: (${ratings.join(', ')})`;
        }
        else {
            // "Môn học", Tin học, Công nghệ
            const inputs = Array.from(row.querySelectorAll('input[maxlength="1"]'));
            const target = (mode === 'GK') ? cells[2].querySelector('input') : inputs[1];
            const val = target?.value.toUpperCase();
            if (val && ["T", "H", "Đ", "C"].includes(val)) rowInfo = `HS${dataForAI.length + 1}: ${val}`;
        }

        if (rowInfo) dataForAI.push(rowInfo);
    });
    return dataForAI;
}

const COMP_MAX_CHARS = 250;          // SMAS chỉ cho tối đa 250 kí tự mỗi ô nhận xét
// Phòng khi Gemini viết quá dài: cắt tại dấu câu gần nhất để không đứt giữa chữ
// Bỏ dấu chấm phẩy (đổi thành dấu phẩy), không cách trước dấu câu, cách đúng 1 khoảng sau dấu câu
function cleanPunct(text) {
    return text.replace(/\s*[;；]\s*/g, ', ')
        .replace(/\s+([,.!?:])/g, '$1')
        .replace(/([,.!?:])(?=\p{L})/gu, '$1 ')
        .replace(/v\. v\./g, 'v.v.')
        .replace(/,(\s*,)+/g, ',')
        .replace(/,\s*(?=[.!?])/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim()
        .replace(/[,:]$/, '.');
}

function limitComment(text, max) {
    const t = cleanPunct(text.normalize('NFC'));
    if (t.length <= max) return t;
    const sentences = t.match(/[^.!?]+[.!?]*/g) || [t];
    const last = sentences[sentences.length - 1].trim();
    if (sentences.length > 1 && last.length < max - 60) {      // cắt phần đầu, giữ câu khắc phục ở cuối
        return limitComment(sentences.slice(0, -1).join('').trim(), max - last.length - 1) + ' ' + last;
    }
    const head = t.slice(0, max);
    let cut = Math.max(head.lastIndexOf('.'), head.lastIndexOf(';'), head.lastIndexOf(','));
    if (cut < max / 2) cut = head.slice(0, max - 1).lastIndexOf(' ');
    if (cut <= 0) cut = max - 1;
    return head.slice(0, cut).replace(/[\s.,;]+$/, '') + '.';
}

/* ============================== NĂNG LỰC ĐẶC THÙ: BIỂU HIỆN THEO MÔN HỌC ============================== */
// Mỗi năng lực đặc thù gắn với môn học tương ứng. Gemini dùng phần "biểu hiện" để nhận xét đúng năng lực, không nhận xét chung chung.
function getNldtInfo(name, isLop12) {
    const info = {
        "Ngôn ngữ": {
            mon: "Tiếng Việt",
            bieuhien: "nghe - nói - đọc - viết: đọc đúng, đọc to rõ ràng, đọc hiểu; viết đúng chính tả, chữ viết và trình bày; viết câu, đoạn văn; vốn từ và cách diễn đạt; mạnh dạn phát biểu, kể chuyện"
        },
        "Tính toán": {
            mon: "Toán",
            bieuhien: "nắm số và phép tính, tính nhanh và chính xác; giải bài toán có lời văn; nhận biết hình học và đo lường; suy luận, lập luận; trình bày bài giải rõ ràng; cẩn thận, biết kiểm tra lại bài"
        },
        "Khoa học": {
            mon: isLop12 ? "Tự nhiên và Xã hội" : "Tự nhiên và Xã hội (lớp 3), Khoa học (lớp 4, 5)",
            bieuhien: isLop12
                ? "quan sát, nhận biết về gia đình, trường học, cộng đồng, cây cối, con vật, cơ thể người; giữ gìn sức khỏe và an toàn; đặt câu hỏi, nêu nhận xét về sự vật, hiện tượng; vận dụng vào cuộc sống, bảo vệ môi trường"
                : "quan sát, tìm hiểu và giải thích hiện tượng tự nhiên; giữ gìn sức khỏe, bảo vệ môi trường; vận dụng kiến thức vào thực tế"
        },
        "Công nghệ": {
            mon: "Công nghệ",
            bieuhien: "hiểu biết về công nghệ quanh em; sử dụng sản phẩm công nghệ an toàn; làm sản phẩm thủ công, kĩ thuật theo hướng dẫn (cắt, gấp, lắp ghép); chăm sóc cây trồng, vật nuôi; ý thức an toàn và tiết kiệm"
        },
        "Tin học": {
            mon: "Tin học",
            bieuhien: "sử dụng máy tính, chuột, bàn phím đúng cách; thao tác với phần mềm (soạn thảo, trình chiếu, vẽ, lập trình trực quan); tìm kiếm, lưu trữ thông tin; an toàn khi dùng Internet"
        },
        "Thẩm mỹ": {
            mon: "Mĩ thuật",
            bieuhien: "quan sát và cảm nhận cái đẹp, tạo hình, phối màu, bố cục, sáng tạo và hoàn thành sản phẩm"
        },
        "Thể chất": {
            mon: "Giáo dục thể chất",
            bieuhien: "thực hiện đúng động tác và kĩ năng vận động; nhanh nhẹn, khéo léo, dẻo dai; tuân thủ luật chơi và kỉ luật tập luyện; tham gia tích cực; giữ an toàn, rèn luyện sức khỏe"
        }
    };
    return info[name] || { mon: name, bieuhien: "" };
}

// Kiến thức đang học của môn tương ứng với năng lực, lấy ngẫu nhiên vài bài trong CURRICULUM để mỗi lần viết có ý mới
function getNldtKnowledge(name, grade) {
    const subjects = {
        "Ngôn ngữ": ["Tiếng Việt"], "Tính toán": ["Toán"],
        "Khoa học": [Number(grade) <= 3 ? "Tự nhiên và Xã hội" : "Khoa học"],
        "Công nghệ": ["Công nghệ"], "Tin học": ["Tin học"],
        "Thẩm mỹ": ["Mĩ thuật"], "Thể chất": ["Giáo dục thể chất"]
    }[name] || [];
    const month = new Date().getMonth() + 1;
    const hk = (month >= 8 || month === 1) ? 0 : 1;      // tháng 8 đến tháng 1: học kì I
    const out = [];
    subjects.forEach(s => {
        const groups = getLessonGroups(s, grade);
        const term = groups.find(g => g.group === ['Cuối học kì I', 'Cuối học kì II'][hk]);
        const half = Math.ceil(groups.length / 2);       // môn chia theo chủ đề: nửa đầu là học kì I
        let items = term ? term.items.slice()
            : (hk === 0 ? groups.slice(0, half) : groups.slice(half)).reduce((a, g) => a.concat(g.items), []);
        if (s === "Tiếng Việt") {                        // ưu tiên bài thể hiện kĩ năng, bớt tên bài đọc
            const skill = items.filter(x => /^(Viết|Luyện|LTVC|Nói)/i.test(x));
            if (skill.length >= 6) items = skill;
        }
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        out.push(...items.slice(0, subjects.length > 1 ? 6 : 10));
    });
    return out.join('; ');
}

function buildNldtPrompt(category, dataForAI, note) {
    const isLop12 = category.includes("1,2");
    const grade = document.getElementById('ai-comp-grade').value;
    // Lấy tên các năng lực thật sự có mức đạt trong dữ liệu (giữ đúng thứ tự)
    const names = [];
    dataForAI.forEach(line => {
        (line.match(/[^(,:]+:[THĐC]/g) || []).forEach(part => {
            const n = part.split(':')[0].trim();
            if (n && names.indexOf(n) === -1) names.push(n);
        });
    });
    const nldtText = names.map(n => {
        const i = getNldtInfo(n, isLop12);
        const known = getNldtKnowledge(n, grade);
        return `         - ${n} (môn: ${i.mon})\n           Định hướng: ${i.bieuhien}` + (known ? `\n           Kiến thức đang học: ${known}` : '');
    }).join('\n');

    return `Viết đúng ${dataForAI.length} dòng nhận xét về năng lực đặc thù của học sinh lớp ${grade}. Nội dung phải đúng trình độ lớp ${grade}, không nêu yêu cầu cao hơn.
         Mỗi em 1 dòng, bắt đầu bằng "Em ". Câu nhận xét như giáo viên viết thật.
         Dữ liệu mỗi em gồm mức đạt của từng năng lực. Với MỖI năng lực có ghi mức đạt của em đó, hãy nhận xét đúng biểu hiện của năng lực ấy theo gợi ý bên dưới, theo thứ tự ở mục "Bố cục" bên dưới. Không nhận xét năng lực nào không có trong dữ liệu của em đó, không lấy biểu hiện của năng lực này gán sang năng lực khác.
         Thông tin từng năng lực:
${nldtText}
         Cách viết ý: phần "Định hướng" chỉ là gợi ý về hướng nhận xét, KHÔNG chép lại nguyên câu chữ. Hãy dựa vào "Kiến thức đang học" và hiểu biết của thầy cô về môn học ở lớp ${grade} để tự viết ý MỚI: em vận dụng kiến thức, kĩ năng đó thế nào, đúng với năng lực đang nói. Đổi ý giữa các em, không em nào cũng nói cùng một kĩ năng.
         Quy tắc theo mức đạt: Mức T thì khen. Mức H/Đ thì khen nhẹ, không dùng từ giỏi, rất tốt, tốt, xuất sắc, nổi bật. Mức C thì không khen.
         Bố cục (bắt buộc): phần đầu nhận xét các năng lực mức T, H, Đ (giữ thứ tự trong dữ liệu). Câu CUỐI CÙNG luôn là hướng khắc phục hoặc phát huy, không đặt hướng khắc phục ở giữa.
         - Nếu em có năng lực mức C: câu cuối nêu đúng hạn chế cụ thể của năng lực mức C đó, rồi nêu cách khắc phục chính hạn chế ấy (ví dụ dạng "Em còn ... , cần ... để ..."). Có nhiều năng lực mức C thì gộp hết vào câu cuối này.
         - Nếu em không có mức C: câu cuối nêu một hướng phát huy cho năng lực mức H/Đ (hoặc mức T nếu tất cả đều T).
         Mỗi em dùng cách diễn đạt khác nhau, tránh lặp lại y hệt. Không nêu tên môn học, tên bài, tên lớp, tên sách; diễn đạt thành kĩ năng, việc làm cụ thể của em. Không nêu nội dung ngoài chương trình lớp ${grade}, không bịa sự việc, thành tích hay điểm số.
         Mỗi nhận xét nằm trên một dòng duy nhất, gồm 2 câu ngắn gọn, dài khoảng 180 đến 230 ký tự, TUYỆT ĐỐI không quá ${COMP_MAX_CHARS} ký tự (tính cả dấu cách). Để vừa độ dài, mỗi năng lực chỉ nêu một cụm 3 đến 6 từ, gộp các năng lực cùng mức vào một ý; câu cuối (khắc phục hoặc phát huy) không quá 90 ký tự.
         Dữ liệu mức đạt từng em:
         ${dataForAI.join('\n')}
         Ghi chú thêm: ${note}.
         Dấu câu: TUYỆT ĐỐI không dùng dấu chấm phẩy (;). Trước dấu câu không có khoảng trắng, sau dấu câu cách đúng một khoảng.
         Yêu cầu: Không đánh số, chỉ trả về nội dung nhận xét.`;
}

/* ============================== CÂU LỆNH GỬI GEMINI ============================== */
function buildPrompt(category, dataForAI, note) {
    if (category.includes("Năng lực đặc thù")) return buildNldtPrompt(category, dataForAI, note);
    let subjectContext = "";
    let contentName = category;
    if (isSubjectWithGrade(category)) {
        const grade = document.getElementById('ai-grade').value;
        const lessons = getSelectedLessons();
        const subjectName = document.getElementById('ai-subject').value;
        contentName = subjectName;
        const focus = getFocus(subjectName);
        const lessonText = lessons.length > 0
            ? `\n         Các bài học đã học trong giai đoạn này:\n         - ${lessons.join('\n         - ')}\n         YÊU CẦU QUAN TRỌNG: mỗi nhận xét phải gắn với kiến thức hoặc kĩ năng CỤ THỂ của 1 đến 2 nội dung trong danh sách trên, diễn đạt tự nhiên như lời giáo viên (ví dụ: thuộc bảng nhân, nhận biết được các hình, đọc diễn cảm đoạn văn, biết sử dụng đúng dụng cụ). Luân phiên các nội dung khác nhau giữa các em, không liệt kê hết tất cả. Không viết chung chung kiểu chỉ nói học tập tốt, chăm chỉ, tích cực mà không có nội dung cụ thể. TUYỆT ĐỐI không ghi số bài, không chép nguyên tên bài hay tên chủ đề, không ghi chữ "Bài" hay "Chủ đề" kèm tên.`
            : "";
        subjectContext = `
         Bối cảnh: môn ${subjectName} lớp ${grade}, sách Kết nối tri thức với cuộc sống.${lessonText}
         Khi nhận xét hãy gắn với đặc trưng môn học như: ${focus}.
         Chỉ nhắc đến nội dung thuộc đúng các bài đã nêu${lessons.length > 0 ? "" : " và chương trình lớp " + grade}, không nêu kiến thức ngoài chương trình, không bịa chi tiết cụ thể.
         Mỗi em dùng cách diễn đạt khác nhau, tránh lặp lại y hệt.
         Không nhắc tên lớp, tên sách, tên môn học, tên bài hay tên chủ đề trong nhận xét.`;
    }

    return `Viết đúng ${dataForAI.length} dòng nhận xét cho nội dung "${contentName}". 
         Mỗi em 1 dòng, bắt đầu bằng "Em ". 
         Câu nhận xét như giáo viên viết thật.
        Quy tắc: Mức T thì khen.
         Mức H/Đ thì khen nhẹ và nêu hướng phát huy.không dùng từ giỏi, rất tốt, tốt, xuất săc, nổi bậc.
         Mức C thì nêu hạn chế, nêu hướng khắc phục.${subjectContext}
         Độ dài: mỗi nhận xét tối đa ${COMP_MAX_CHARS} ký tự (tính cả dấu cách), viết ngắn gọn, trọn ý.
         Dữ liệu mức đạt từng em:
         ${dataForAI.join('\n')}
         Ghi chú thêm: ${note}.
         Dấu câu: TUYỆT ĐỐI không dùng dấu chấm phẩy (;). Trước dấu câu không có khoảng trắng, sau dấu câu cách đúng một khoảng.
         Yêu cầu: Không nhắc tên lớp, tên bài học, tên sách. Không đánh số, chỉ trả về nội dung nhận xét.`;
}

/* ============================== GHI NHẬN XÉT VÀO SMAS ============================== */
function simulatePaste(element, text) {
    element.focus();
    element.value = text;
    ['input', 'change', 'blur'].forEach(ev => element.dispatchEvent(new Event(ev, { bubbles: true })));
}

async function distributeComments(rawText) {
    const lines = extractEmLines(rawText);
    const mode = document.querySelector('input[name="ai-mode"]:checked').value;
    const category = document.getElementById('ai-category').value;
    const allRows = Array.from(document.querySelectorAll('tr')).filter(r => r.querySelector('td') && r.getClientRects().length > 0);

    let idx = 0;
    for (const row of allRows) {
        const cells = row.querySelectorAll('td');
        if (cells.length < 5 || getComputedStyle(cells[1]).color === 'rgb(255, 0, 0)') continue;

        let hasData = false;
        if (category === "Phẩm chất" || category === "Năng lực đặc thù (Lớp 1,2)") {
            const cols = (mode === 'GK') ? [2, 3, 4, 5, 6] : [8, 9, 10, 11, 12];
            hasData = cols.some(c => cells[c]?.querySelector('input')?.value);
        } else if (category === "Năng lực chung") {
            const cols = (mode === 'GK') ? [2, 3, 4] : [6, 7, 8];
            hasData = cols.some(c => cells[c]?.querySelector('input')?.value);
        } else if (category === "Năng lực đặc thù (Lớp 3,4,5)") {
            const cols = (mode === 'GK') ? [2, 3, 4, 5, 6, 7, 8] : [10, 11, 12, 13, 14, 15, 16];
            hasData = cols.some(c => cells[c]?.querySelector('input')?.value);
        } else {
            const inputs = Array.from(row.querySelectorAll('input[maxlength="1"]'));
            const target = (mode === 'GK') ? cells[2].querySelector('input') : inputs[1];
            hasData = target && target.value;
        }

        if (hasData && lines[idx]) {
            const textareas = Array.from(row.querySelectorAll('textarea[id^="comment_"]'));
            const field = (mode === 'GK') ? textareas[0] : textareas[textareas.length - 1];
            if (field) {
                simulatePaste(field, limitComment(lines[idx], COMP_MAX_CHARS));
                idx++;
                setStatus(`✅ Ghi: ${idx}/${lines.length}`);
                await sleep(150);
            }
        }
    }
    return idx;
}

/* ============================== PHÍA TRANG GEMINI ============================== */
function runGeminiSide() {
    // Cửa sổ Gemini do script mở (an toàn: không đụng tới các tab Gemini khác của thầy/cô)
    // Tab nền do script mở được đánh dấu bằng #ai-smas (nhớ lại trong tab phòng khi Gemini đổi địa chỉ)
    let myTab = location.hash.indexOf('ai-smas') !== -1;
    try {
        if (myTab) sessionStorage.setItem('aiSmasTab', '1');
        else myTab = sessionStorage.getItem('aiSmasTab') === '1';
    } catch (e) {}
    const IS_MY_WINDOW = myTab || (window.name === 'GeminiWindow') || !!window.opener;
    // Trang này được nạp lúc nào. Cửa sổ do script mở cho một lần chạy luôn được nạp SAU khi bấm "BẮT ĐẦU GHI"
    // (mã lần chạy chính là thời điểm bấm). Các tab Gemini cũ của thầy/cô nạp trước đó nên không bị đụng tới.
    const PAGE_LOADED_AT = Date.now();
    const isFreshFor = runId => !!runId && PAGE_LOADED_AT >= Number(runId) - 2000;
    let ownedRun = '';                       // lần chạy mà trang này đã trực tiếp gửi/nhận
    const claimIfFresh = runId => { if (isFreshFor(runId)) ownedRun = runId; };
    const SEND_RE = /(gửi|send|submit)/i;
    const NOT_SEND_RE = /(feedback|phản hồi|chia sẻ|share|dừng|stop|cancel|hủy|huỷ)/i;
    const RESPONSE_SELECTORS = ['.model-response-text', 'message-content', 'model-response .markdown', '.markdown'];

    function isVisible(el) {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) return false;
        const st = getComputedStyle(el);
        return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0';
    }
    function inputTextLen(el) {
        if (!el) return 0;
        const v = (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') ? el.value : (el.innerText || el.textContent || '');
        return (v || '').trim().length;
    }

    // Tìm ô nhập theo đặc điểm (không phụ thuộc tên cố định)
    function findInput() {
        const cands = Array.from(document.querySelectorAll(
            'div[role="textbox"], [contenteditable="true"], [contenteditable=""], textarea, input[type="text"]'
        )).filter(el => isVisible(el) && !el.readOnly && !el.disabled && !el.closest('[aria-hidden="true"]'));
        if (cands.length === 0) return null;
        const score = (el) => {
            const r = el.getBoundingClientRect();
            let s = r.bottom + r.width / 10;
            if (el.getAttribute('role') === 'textbox') s += 1000;
            if (el.closest('rich-textarea, .input-area, [class*="input"], [class*="prompt"], [class*="chat"]')) s += 300;
            return s;
        };
        cands.sort((a, b) => score(b) - score(a));
        return cands[0];
    }

    // Dán nội dung (nhiều cách)
    function setText(el, text) {
        el.focus();
        if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
            const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
            Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, text);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
            return;
        }
        try {
            const sel = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(el);
            sel.removeAllRanges();
            sel.addRange(range);
        } catch (e) {}
        let ok = false;
        try { ok = document.execCommand('insertText', false, text); } catch (e) {}
        const enough = () => inputTextLen(el) >= Math.min(20, text.length);
        if (!ok || !enough()) {
            try {
                const dt = new DataTransfer();
                dt.setData('text/plain', text);
                el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
            } catch (e) {}
        }
        if (!enough()) {
            el.innerText = text;
            el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
        }
    }

    // Tìm nút gửi theo vị trí quanh ô nhập
    function btnInfo(b) {
        return [b.getAttribute('aria-label'), b.getAttribute('mattooltip'), b.getAttribute('title'),
            b.getAttribute('data-test-id'), b.getAttribute('data-tooltip'), b.className, b.innerText].filter(Boolean).join(' ');
    }
    function isUsable(b) { return b && !b.disabled && b.getAttribute('aria-disabled') !== 'true'; }
    function findSendButton(input) {
        let node = input;
        for (let i = 0; i < 9 && node && node.parentElement; i++) {
            node = node.parentElement;
            const btns = Array.from(node.querySelectorAll('button, [role="button"]')).filter(isVisible);
            const hit = btns.find(b => { const t = btnInfo(b); return SEND_RE.test(t) && !NOT_SEND_RE.test(t); });
            if (hit) return hit;
        }
        const all = Array.from(document.querySelectorAll('button, [role="button"]')).filter(isVisible);
        const hit = all.find(b => { const t = btnInfo(b); return SEND_RE.test(t) && !NOT_SEND_RE.test(t); });
        if (hit) return hit;
        const ir = input.getBoundingClientRect();
        const near = all.filter(b => {
            const r = b.getBoundingClientRect();
            return isUsable(b) && r.left >= ir.right - 120 && Math.abs((r.top + r.bottom) / 2 - (ir.top + ir.bottom) / 2) < 80
                && !NOT_SEND_RE.test(btnInfo(b));
        });
        near.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
        return near[0] || null;
    }
    function pressEnter(el, withCtrl) {
        el.focus();
        ['keydown', 'keypress', 'keyup'].forEach(type => {
            el.dispatchEvent(new KeyboardEvent(type, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, ctrlKey: !!withCtrl, bubbles: true, cancelable: true }));
        });
    }
    function trySend(input, n) {
        const btn = findSendButton(input);
        if ((n % 4 === 1 || n % 4 === 3) && isUsable(btn)) { btn.click(); return; }
        pressEnter(input, n % 4 === 0);
    }

    // Máy trạng thái gửi
    let st = { active: false };
    function finishSend(ok) {
        const runId = st.runId || bus.get('runId', '');
        st.active = false;
        st.finished = true;
        claimIfFresh(runId);
        bus.set('pendingPrompt', '');
        bus.set('sendStatus', (ok ? 'ok:' : 'fail:') + runId);
    }
    setInterval(() => {
        const pending = bus.get('pendingPrompt', '');
        if (!pending) { st = { active: false }; return; }
        if (st.finished && st.text === pending) return;
        if (!st.active) {
            st = { active: true, finished: false, startedAt: Date.now(), text: pending, runId: bus.get('runId', ''), insertedAt: 0, insertTries: 0, attempts: 0, lastAttemptAt: 0 };
        }
        if (Date.now() - st.startedAt > 45000) return finishSend(false);

        const input = findInput();
        if (!input) return;
        const len = inputTextLen(input);

        if (!st.insertedAt || (len < 10 && st.attempts === 0)) {
            if (st.insertTries >= 5) return finishSend(false);
            st.insertTries++;
            setText(input, st.text);
            st.insertedAt = Date.now();
            return;
        }
        if (Date.now() - st.insertedAt < 700) return;
        if (st.attempts > 0 && len < 10) return finishSend(true);
        if (Date.now() - st.lastAttemptAt < 1200) return;
        st.attempts++;
        st.lastAttemptAt = Date.now();
        trySend(input, st.attempts);
    }, 800);

    // ---------- Dọn dẹp sau khi xong: xóa cuộc trò chuyện + đóng cửa sổ ----------
    const normText = t => (t || '').replace(/\s+/g, ' ').trim();
    async function waitFor(fn, ms, step) {
        const t0 = Date.now();
        while (Date.now() - t0 < ms) {
            let v = null;
            try { v = fn(); } catch (e) {}
            if (v) return v;
            await sleep(step || 250);
        }
        return null;
    }
    function currentConversationId() {
        const m = location.pathname.match(/\/app\/([A-Za-z0-9_-]{6,})/);
        return m ? m[1] : '';
    }
    const rendered = el => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== 'none';
    };
    // Trả về 'ok' nếu xóa được, ngược lại là mã lý do
    async function deleteConversation() {
        const log = (...a) => console.log('[AI SMAS Gemini] xóa trò chuyện:', ...a);
        const convId = currentConversationId();
        if (!convId) { log('URL chưa có mã cuộc trò chuyện'); return 'noconv'; }

        const ACT_RE = /(conversation actions|hành động.*cuộc trò chuyện|menu hành động|actions menu|more options|tùy chọn khác|thêm tùy chọn)/i;
        // Tìm nút "⋯" đúng của cuộc trò chuyện hiện tại (nút này có thể chỉ hiện khi rê chuột nên không xét độ mờ)
        const findActionBtn = () => {
            let c = Array.from(document.querySelectorAll('[data-test-id="actions-menu-button"]')).filter(rendered);
            if (!c.length) c = Array.from(document.querySelectorAll('button, [role="button"]')).filter(b => rendered(b) && ACT_RE.test(btnInfo(b)));
            for (const b of c) {
                // Đi lên đến khối nhỏ nhất có chứa liên kết cuộc trò chuyện
                let node = b.parentElement;
                for (let i = 0; i < 6 && node; i++, node = node.parentElement) {
                    const links = node.querySelectorAll('a[href*="/app/"]');
                    if (links.length) {
                        if (Array.from(links).every(a => (a.getAttribute('href') || '').indexOf(convId) !== -1)) return b;
                        // Dự phòng: khối này là cuộc trò chuyện đang được chọn (đang mở)
                        if (links.length === 1 && (node.matches('.selected, [aria-current="page"], [aria-selected="true"]') ||
                            node.querySelector('.selected, [aria-current="page"], [aria-selected="true"]'))) return b;
                        break;                            // nút này thuộc cuộc trò chuyện khác -> bỏ qua
                    }
                }
            }
            return null;                                  // không chắc đúng cuộc trò chuyện thì không xóa
        };

        let btn = findActionBtn();
        if (!btn) {
            // Cửa sổ nhỏ: danh sách bên trái đang thu gọn -> mở menu chính
            const menu = document.querySelector('[data-test-id="side-nav-menu-button"]') ||
                Array.from(document.querySelectorAll('button')).find(b => rendered(b) && /(menu chính|main menu)/i.test(btnInfo(b)));
            log('mở menu bên trái:', !!menu);
            if (menu) { menu.click(); await sleep(1200); }
            btn = await waitFor(findActionBtn, 7000);
        }
        if (!btn) { log('không thấy nút ⋯ của cuộc trò chuyện'); return 'nobtn'; }
        try { const item = btn.closest('div'); if (item) ['mouseover', 'mouseenter'].forEach(t => item.dispatchEvent(new MouseEvent(t, { bubbles: true }))); } catch (e) {}
        btn.click();
        await sleep(600);

        const DEL_RE = /(^|\s)(xóa|xoá|delete)(\s|$)/i;
        const BAD_RE = /(ghim|đổi tên|chia sẻ|tất cả|\b(pin|rename|share|all)\b)/i;
        const isDelBtn = b => { const t = normText(b.innerText || b.textContent); return DEL_RE.test(t) && !BAD_RE.test(t); };

        const delItem = await waitFor(() => {
            const d = document.querySelector('[data-test-id="delete-button"]');
            if (d && rendered(d)) return d;
            const root = document.querySelector('.cdk-overlay-container') || document;
            return Array.from(root.querySelectorAll('button, [role="menuitem"]')).filter(rendered).find(isDelBtn);
        }, 5000);
        if (!delItem) { log('không thấy mục Xóa trong menu'); return 'nomenu'; }
        delItem.click();
        await sleep(700);

        const confirmBtn = await waitFor(() => {
            const c = document.querySelector('[data-test-id="confirm-button"]');
            if (c && rendered(c)) return c;
            const root = document.querySelector('mat-dialog-container, [role="dialog"], [role="alertdialog"], .cdk-overlay-container');
            if (!root) return null;
            return Array.from(root.querySelectorAll('button')).filter(rendered).find(isDelBtn);
        }, 5000);
        if (!confirmBtn) { log('không thấy nút xác nhận Xóa'); return 'noconfirm'; }
        confirmBtn.click();

        const gone = await waitFor(() => !currentConversationId() || !document.querySelector('a[href*="' + convId + '"]'), 7000);
        log(gone ? 'đã xóa' : 'đã bấm xóa nhưng cuộc trò chuyện vẫn còn');
        return gone ? 'ok' : 'still';
    }

    const handledCleanup = {};
    async function doCleanup(req) {
        let code = '';
        try { if (req.del) code = await deleteConversation(); } catch (e) { code = 'error'; console.error('[AI SMAS Gemini]', e); }
        const result = !req.del ? 'close' : (code === 'ok' ? 'del' : 'nodel:' + code);
        bus.set('cleanupDone', req.runId + ':' + result);
        if (req.close) setTimeout(() => { try { window.close(); } catch (e) {} }, 1200);
    }
    setInterval(() => {
        const raw = bus.get('cleanup', '');
        if (!raw) return;
        let req = null;
        try { req = JSON.parse(raw); } catch (e) { return; }
        if (!req || handledCleanup[req.t]) return;
        // Chỉ dọn ở đúng cửa sổ vừa được mở cho lần chạy này
        if (!(isFreshFor(req.runId) && (req.runId === ownedRun || IS_MY_WINDOW))) return;
        handledCleanup[req.t] = true;
        console.log('[AI SMAS Gemini] nhận lệnh dọn dẹp', req);
        doCleanup(req);
    }, 1000);

    // Đọc câu trả lời, gửi về SMAS
    function getResponseLines(expected) {
        for (const sel of RESPONSE_SELECTORS) {
            const all = document.querySelectorAll(sel);
            if (all.length > 0) {
                const text = all[all.length - 1].innerText || "";
                const lines = extractEmLines(text);
                if (lines.length >= expected) return lines;
            }
        }
        const all = extractEmLines(document.body.innerText || "");
        if (all.length >= expected) return all.slice(all.length - expected);
        return [];
    }
    let lastLen = 0, stable = 0;
    setInterval(() => {
        const expected = Number(bus.get('expectedCount', 0)) || 0;
        if (expected > 0) {
            const lines = getResponseLines(expected);
            if (lines.length >= expected) {
                const text = lines.join('\n');
                if (text.length === lastLen) stable++; else { lastLen = text.length; stable = 0; }
                if (stable >= 2) { // Gemini ngừng viết khoảng 4 giây
                    claimIfFresh(bus.get('runId', ''));
                    bus.set('finalResult', JSON.stringify({ runId: bus.get('runId', ''), text: text }));
                    bus.set('expectedCount', 0);
                    lastLen = 0; stable = 0;
                }
            } else { lastLen = 0; stable = 0; }
        } else { lastLen = 0; stable = 0; }
    }, 2000);
}

/* ============================== BÁO CÓ BẢN MỚI (không phụ thuộc vào tự cập nhật của Tampermonkey) ============================== */
const UPDATE_RAW_URL = 'https://raw.githubusercontent.com/kim8592/smas-gemini-web/main/smas-gemini-web.user.js';
function currentVersion() {
    try { if (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) return String(GM_info.script.version); } catch (e) {}
    return '?';
}
// So sánh số phiên bản dạng 3.10.1: trả về >0 nếu a mới hơn b
function cmpVersion(a, b) {
    const pa = String(a).split('.').map(x => parseInt(x, 10) || 0);
    const pb = String(b).split('.').map(x => parseInt(x, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        const d = (pa[i] || 0) - (pb[i] || 0);
        if (d !== 0) return d;
    }
    return 0;
}
// Có bản mới thì khóa bảng tiện ích cho đến khi người dùng cập nhật
function lockPanel() {
    const panel = document.getElementById('ai-smas-panel');
    if (!panel || panel.parentNode.id === 'ai-smas-locked') return;
    const box = document.createElement('div');       // bọc bảng trong khối ẩn: bấm logo cũng không mở được
    box.id = 'ai-smas-locked';
    box.style.display = 'none';
    panel.parentNode.insertBefore(box, panel);
    box.appendChild(panel);
    const mini = document.getElementById('ai-mini');
    if (mini) mini.style.visibility = 'hidden';
}
function showUpdateBanner(newVer, tries) {
    if (document.getElementById('ai-update-banner')) return;
    const c = document.getElementById('ai-smas-container');
    if (!c) { if ((tries || 0) < 10) setTimeout(() => showUpdateBanner(newVer, (tries || 0) + 1), 3000); return; }
    const b = document.createElement('div');
    b.id = 'ai-update-banner';
    b.style = 'clear:both; float:right; margin-top:5px; max-width:240px; background:#fff3cd; color:#664d03; border:1px solid #e0a800; border-radius:6px; padding:5px 8px; font-size:11px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.3); line-height:1.4;';
    b.textContent = '🔒 Có bản mới ' + newVer + ' (đang dùng ' + currentVersion() + '). Cần cập nhật mới dùng tiếp được: bấm vào đây, chọn "Cập nhật/Update" ở trang hiện ra, rồi nhấn F5 trang này.';
    b.onclick = () => { window.open(UPDATE_RAW_URL, '_blank'); };
    const panel = document.getElementById('ai-smas-panel');
    c.insertBefore(b, panel && panel.parentNode === c ? panel : null);
    lockPanel();
}
// Tải qua Tampermonkey để trang VTSMAS không chặn được; không có thì mới dùng fetch
function fetchText(url) {
    if (typeof GM_xmlhttpRequest !== 'function') {
        return fetch(url, { cache: 'no-store' }).then(r => r.ok ? r.text() : '');
    }
    return new Promise((resolve, reject) => GM_xmlhttpRequest({
        method: 'GET', url: url, timeout: 20000,
        onload: r => resolve(r.status === 200 ? r.responseText : ''),
        onerror: reject, ontimeout: reject
    }));
}
async function checkForUpdate() {
    if (IS_GEMINI) return;
    const known = String(bus.get('latestVersion', ''));       // bản mới đã thấy lần trước: hiện lại sau khi F5
    if (known && cmpVersion(known, currentVersion()) > 0) showUpdateBanner(known, 0);
    const last = Number(bus.get('lastUpdateCheck', 0)) || 0;
    if (Date.now() - last < 10 * 60 * 1000) return;            // tối đa 10 phút kiểm tra một lần
    bus.set('lastUpdateCheck', Date.now());
    try {
        const text = await fetchText(UPDATE_RAW_URL + '?t=' + Date.now());
        const m = text.match(/\/\/\s*@version\s+([0-9][0-9.]*)/);
        if (!m) return;
        bus.set('latestVersion', m[1]);
        if (cmpVersion(m[1], currentVersion()) > 0) showUpdateBanner(m[1], 0);
    } catch (e) { bus.set('lastUpdateCheck', 0); /* mất mạng: bỏ qua, lần sau kiểm tra lại */ }
}

/* ============================== CHÉP MỨC ĐẠT: MÔN HỌC -> NĂNG LỰC ĐẶC THÙ ============================== */
// Quy đổi mức đạt: môn học (T/H/C) -> năng lực (T/Đ/C)
const XFER_CONVERT = { 'T': 'T', 'H': 'Đ', 'Đ': 'Đ', 'C': 'C' };
const XFER_RANK = { 'C': 0, 'Đ': 1, 'T': 2 };
const XFER_SUBJECTS = ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Khoa học", "Công nghệ", "Tin học", "Mĩ thuật", "Giáo dục thể chất"];
const XFER_SHORT = { 'Tiếng Việt': 'TV', 'Toán': 'Toán', 'Tự nhiên và Xã hội': 'TNXH', 'Khoa học': 'KH', 'Công nghệ': 'CN', 'Tin học': 'Tin', 'Âm nhạc': 'Âm nhạc', 'Mĩ thuật': 'Mĩ thuật', 'Giáo dục thể chất': 'GDTC' };
const XFER_COMPS = ["Ngôn ngữ", "Tính toán", "Khoa học", "Công nghệ", "Tin học", "Thẩm mỹ", "Thể chất"];
// Gợi ý: năng lực nào lấy từ môn nào (Thẩm mỹ chỉ lấy từ Mĩ thuật)
const COMP_SOURCES = {
    "Ngôn ngữ": ["Tiếng Việt"],
    "Tính toán": ["Toán"],
    "Khoa học": ["Tự nhiên và Xã hội", "Khoa học"],
    "Công nghệ": ["Công nghệ"],
    "Tin học": ["Tin học"],
    "Thẩm mỹ": ["Mĩ thuật"],
    "Thể chất": ["Giáo dục thể chất"]
};

function normName(t) {
    return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
// Kho dữ liệu: subjects[tên môn][GK|CK] = { savedAt, rows: [{stt, name, val}] }
function loadXfer() {
    try {
        const o = JSON.parse(bus.get('xfer', '') || '{}');
        if (!o || !o.subjects) return { subjects: {} };
        Object.keys(o.subjects).forEach(n => {          // đổi dữ liệu dạng cũ (bản 4.0) sang dạng mới
            const v = o.subjects[n];
            if (v && v.rows && v.mode) o.subjects[n] = { [v.mode]: { savedAt: v.savedAt, rows: v.rows } };
        });
        return o;
    } catch (e) { return { subjects: {} }; }
}
function saveXfer(o) { bus.set('xfer', JSON.stringify(o)); }

// Các dòng học sinh đang hiện trên trang (bỏ dòng tên màu đỏ, giống phần nhận xét)
function xferRows() {
    return Array.from(document.querySelectorAll('tr'))
        .filter(r => r.querySelector('td') && r.getClientRects().length > 0)
        .map(row => ({ row: row, cells: row.querySelectorAll('td') }))
        .filter(o => o.cells.length >= 5 && getComputedStyle(o.cells[1]).color !== 'rgb(255, 0, 0)');
}

// Tiêu đề (cố gắng đoán) của cột thứ colIdx, chỉ để thầy/cô đối chiếu
function xferHeaderText(colIdx) {
    try {
        const first = xferRows()[0];
        if (!first) return '';
        const table = first.row.closest('table');
        const trs = Array.from(table.querySelectorAll('tr')).filter(r => r.getClientRects().length > 0);
        const occ = [], parts = [];
        let r = 0;
        for (const tr of trs) {
            if (tr === first.row) break;
            occ[r] = occ[r] || [];
            let c = 0;
            Array.from(tr.children).forEach(cell => {
                while (occ[r][c]) c++;
                const cs = cell.colSpan || 1, rs = cell.rowSpan || 1;
                for (let i = 0; i < rs; i++) { occ[r + i] = occ[r + i] || []; for (let j = 0; j < cs; j++) occ[r + i][c + j] = true; }
                if (colIdx >= c && colIdx < c + cs) {
                    const t = (cell.innerText || cell.textContent || '').replace(/\s+/g, ' ').trim();
                    if (t && parts[parts.length - 1] !== t) parts.push(t);
                }
                c += cs;
            });
            r++;
        }
        return parts.join(' / ').slice(0, 80);
    } catch (e) { return ''; }
}

// Cho thầy/cô bấm vào 1 ô để chọn cột (Esc để hủy)
function xferPickColumn() {
    return new Promise(resolve => {
        const cleanup = () => {
            document.removeEventListener('click', onClick, true);
            document.removeEventListener('keydown', onKey, true);
            document.body.style.cursor = '';
        };
        const onClick = ev => {
            const td = ev.target && ev.target.closest ? ev.target.closest('td') : null;
            if (!td || td.closest('#ai-smas-container')) return;
            ev.preventDefault(); ev.stopPropagation();
            cleanup();
            const tdIdx = Array.from(td.parentElement.children).filter(c => c.tagName === 'TD').indexOf(td);
            resolve({ index: tdIdx >= 0 ? tdIdx : td.cellIndex, text: xferHeaderText(td.cellIndex) });
        };
        const onKey = ev => { if (ev.key === 'Escape') { cleanup(); resolve(null); } };
        document.addEventListener('click', onClick, true);
        document.addEventListener('keydown', onKey, true);
        document.body.style.cursor = 'crosshair';
    });
}
// Đối chiếu tiêu đề cột vừa bấm với năng lực và kỳ đang chọn. Trả về lời cảnh báo (hoặc '' nếu khớp / không đọc được tiêu đề)
function xferColumnWarning(headerText, comp, term) {
    const h = normName(headerText);
    if (!h) return '';
    const compKey = { "Ngôn ngữ": "ngon ngu", "Tính toán": "tinh toan", "Khoa học": "khoa hoc", "Công nghệ": "cong nghe", "Tin học": "tin hoc", "Thẩm mỹ": "tham my", "Thể chất": "the chat" }[comp];
    const has = re => re.test(' ' + h + ' ');
    const gk = has(/ (giua|gk|gki|hk1 gk) /) || h.indexOf('giua') >= 0;
    const ck = has(/ (cuoi|ck|cki) /) || h.indexOf('cuoi') >= 0;
    const issues = [];
    if (compKey && h.indexOf(compKey) < 0) issues.push('tiêu đề cột không thấy chữ "' + comp + '"');
    if (term === 'GK' && ck && !gk) issues.push('tiêu đề cột có vẻ là cuối kỳ, trong khi đang chọn giữa kỳ');
    if (term === 'CK' && gk && !ck) issues.push('tiêu đề cột có vẻ là giữa kỳ, trong khi đang chọn cuối kỳ');
    return issues.length ? ('Cột vừa bấm: "' + headerText + '" - ' + issues.join('; ') + '.') : '';
}
// Nhận ra năng lực từ tiêu đề cột vừa bấm ('' nếu không chắc)
function xferDetectComp(headerText) {
    const h = normName(headerText).replace('tham mi', 'tham my');
    const hits = XFER_COMPS.filter(c => h.indexOf(normName(c)) >= 0);
    return hits.length === 1 ? hits[0] : '';
}
function xferHighlight(colIdx, on) {
    xferRows().forEach(o => { const c = o.cells[colIdx]; if (c) c.style.outline = on ? '2px solid #28a745' : ''; });
}

// Bước 1: lấy mức đạt của môn học đang mở (theo kỳ đang chọn)
function xferCapture(label) {
    const mode = document.querySelector('input[name="ai-mode"]:checked').value;
    const out = [];
    xferRows().forEach(o => {
        const inputs = Array.from(o.row.querySelectorAll('input[maxlength="1"]'));
        const target = (mode === 'GK') ? (o.cells[2] && o.cells[2].querySelector('input')) : inputs[1];
        const val = ((target && target.value) || '').trim().toUpperCase();
        if (['T', 'H', 'Đ', 'C'].includes(val)) out.push({ stt: (o.cells[0].innerText || '').trim(), name: (o.cells[1].innerText || '').trim(), val: val });
    });
    if (out.length === 0) return { ok: false, msg: 'Không thấy mức đạt T/H/Đ/C trên trang này. Hãy mở trang điểm của môn học.' };
    const st = loadXfer();
    st.subjects[label] = st.subjects[label] || {};
    st.subjects[label][mode] = { savedAt: Date.now(), rows: out };
    saveXfer(st);
    return { ok: true, count: out.length, mode: mode };
}

/* ============================== TỰ MỞ TỪNG MÔN VÀ LẤY MỨC ĐẠT ============================== */
// Tên thẻ môn trên SMAS (so sau khi đã bỏ dấu và kí tự đặc biệt)
const XFER_TABS = {
    "Tiếng Việt": /^tieng viet$/,
    "Toán": /^toan$/,
    "Tự nhiên và Xã hội": /^tu nhien (va )?xa hoi$/,
    "Khoa học": /^khoa hoc$/,
    "Công nghệ": /^(tin hoc va cong nghe )?(cong nghe|cn)$/,
    "Tin học": /^(tin hoc va cong nghe )?tin hoc$/,
    "Mĩ thuật": /^(nghe thuat )?(mi|my) thuat$/,
    "Giáo dục thể chất": /^(giao duc the chat|gdtc)$/
};
// Môn dùng cho năng lực đặc thù theo từng khối
const XFER_BY_KHOI = {
    '12': ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Mĩ thuật", "Giáo dục thể chất"],
    '345': ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Khoa học", "Công nghệ", "Tin học", "Mĩ thuật", "Giáo dục thể chất"]
};
// Đoán khối từ tên lớp đang mở trên trang (ví dụ 3D3 -> khối 3,4,5). Không chắc thì trả về ''
function xferDetectKhoi() {
    const found = new Set();
    document.querySelectorAll('a,button,span').forEach(el => {
        if (el.closest('#ai-smas-container') || el.closest('table') || el.getClientRects().length === 0) return;
        const m = (el.textContent || '').trim().match(/^([1-5])[A-ZĐ]\d{0,2}$/);
        if (m) found.add(Number(m[1]) <= 2 ? '12' : '345');
    });
    return found.size === 1 ? Array.from(found)[0] : '';
}
function xferFindTab(label) {
    const found = Array.from(document.querySelectorAll('a,button,li,span,div,p')).filter(el => {
        if (el.closest('#ai-smas-container') || el.closest('table')) return false;
        const t = el.textContent || '';
        return t.length < 80 && XFER_TABS[label].test(normName(t)) && el.getClientRects().length > 0;
    });
    return found.find(el => !found.some(o => o !== el && el.contains(o))) || null;   // phần tử trong cùng
}
function xferSignature() {
    return xferRows().map(o => Array.from(o.cells).map(c => {
        const i = c.querySelector('input, textarea');
        return i ? i.value : (c.textContent || '').trim();
    }).join('|')).join('\n');
}
// Bấm thẻ rồi đợi bảng tải xong. Trả về false nếu không thấy dấu hiệu tải dữ liệu mới.
async function xferClickAndWait(tab) {
    const before = xferSignature();
    let lastChange = 0, lastSig = before, obs = null;
    try {
        obs = new PerformanceObserver(list => {
            if (list.getEntries().some(e => e.initiatorType === 'xmlhttprequest' || e.initiatorType === 'fetch')) lastChange = Date.now();
        });
        obs.observe({ entryTypes: ['resource'] });
    } catch (e) {}
    tab.click();
    const start = Date.now();
    let ok = false;
    while (Date.now() - start < 20000) {
        await sleep(250);
        const sig = xferSignature();
        if (sig !== lastSig) { lastSig = sig; lastChange = Date.now(); }
        if (lastChange && Date.now() - lastChange > 1500 && xferRows().length > 0) { ok = true; break; }
        if (!lastChange && Date.now() - start > 8000) break;
    }
    if (obs) obs.disconnect();
    return ok;
}
async function xferCaptureAll(mode, khoi) {
    const wanted = XFER_BY_KHOI[khoi];
    const labels = wanted.filter(n => xferFindTab(n));
    // Lớp 3 học Tự nhiên và Xã hội, lớp 4-5 học Khoa học: chỉ cần thấy một trong hai
    const science = ["Tự nhiên và Xã hội", "Khoa học"];
    const missing = wanted.filter(n => !labels.includes(n) && !(science.includes(n) && science.some(x => labels.includes(x))));
    const res = { done: [], empty: [], failed: [], same: [], labels: labels, missing: missing };
    if (labels.length === 0) return res;
    // Xóa mức đạt cũ cùng kỳ để không lẫn dữ liệu của lớp/lần trước
    const st = loadXfer();
    Object.keys(st.subjects).forEach(n => {
        delete st.subjects[n][mode];
        if (!st.subjects[n].GK && !st.subjects[n].CK) delete st.subjects[n];
    });
    saveXfer(st);
    let prev = '';
    for (const label of labels) {
        setStatus('⏳ Đang mở môn ' + label + '...');
        let tab = xferFindTab(label);
        let ok = !!tab && await xferClickAndWait(tab);
        if (!ok) {   // có thể thẻ này đang mở sẵn: chuyển sang thẻ khác rồi quay lại
            const other = xferFindTab(labels.find(n => n !== label) || label);
            if (other) await xferClickAndWait(other);
            tab = xferFindTab(label);
            ok = !!tab && await xferClickAndWait(tab);
        }
        if (!ok) { res.failed.push(label); continue; }
        const r = xferCapture(label);
        if (!r.ok) { res.empty.push(label); continue; }
        res.done.push(label);
        const now = JSON.stringify(loadXfer().subjects[label][mode].rows);
        if (now === prev) res.same.push(label);
        prev = now;
    }
    const first = xferFindTab(labels[0]);
    if (first) first.click();
    return res;
}

/* ============================== MỘT CHẠM: LẤY MỨC ĐẠT -> GHI NĂNG LỰC ĐẶC THÙ -> LƯU ============================== */
const XFER_FACE_SUBJECT = 'Môn học & HĐGD';
const XFER_FACE_NLDT = 'Năng lực đặc thù';
const xferKey = t => normName(t || '').replace(/[^a-z0-9]/g, '');
const XFER_FACES = [XFER_FACE_SUBJECT, 'Phẩm chất cơ bản', 'Năng lực chung', XFER_FACE_NLDT];

// Các phần tử trong cùng, đang hiện, ngoài tiện ích, có chữ thuộc danh sách keys
function xferByText(keys, root) {
    const found = Array.from((root || document.body).querySelectorAll('*')).filter(el => {
        if (el.closest('#ai-smas-container') || /^(SCRIPT|STYLE|OPTION|SELECT)$/.test(el.tagName)) return false;
        const t = el.tagName === 'INPUT' ? el.value : el.textContent;
        return !!t && t.length < 60 && keys.indexOf(xferKey(t)) >= 0 && el.getClientRects().length > 0;
    });
    return found.filter(el => !found.some(o => o !== el && el.contains(o)));
}
// Bấm như người thật: nhiều kiểu ô chọn chỉ nghe pointerdown/mousedown
function xferRealClick(el) {
    ['pointerdown', 'mousedown', 'pointerup', 'mouseup'].forEach(n => {
        const E = (n.indexOf('pointer') === 0 && window.PointerEvent) ? PointerEvent : MouseEvent;
        el.dispatchEvent(new E(n, { bubbles: true, cancelable: true, button: 0 }));
    });
    el.click();
}
// Vùng chứa ô "Mặt đánh giá" (tìm từ nhãn đi ra ngoài)
function xferFaceBox() {
    let el = xferByText(['matdanhgia'])[0];
    for (let i = 0; el && i < 4; i++) {
        el = el.parentElement;
        if (el && el.querySelector('select, input, [role="combobox"], [role="listbox"], [class*="select"], [class*="dropdown"]')) return el;
        if (el && xferByText(XFER_FACES.map(xferKey), el).length) return el;
    }
    return null;
}
// Chọn ô "Mặt đánh giá"; done() cho biết trang đã chuyển thật chưa. Không được thì trả về false.
async function xferSwitchFace(face, done) {
    if (done()) return true;
    const want = xferKey(face);
    const keys = XFER_FACES.map(xferKey);
    const box = xferFaceBox();

    // Cách 1: ô chọn chuẩn (kể cả loại bị ẩn phía sau ô chọn trang trí)
    for (const select of document.querySelectorAll('select')) {
        if (select.closest('#ai-smas-container')) continue;
        const opt = Array.from(select.options).find(o => xferKey(o.textContent) === want);
        if (!opt) continue;
        select.value = opt.value;
        ['input', 'change'].forEach(n => select.dispatchEvent(new Event(n, { bubbles: true })));
        if (await xferWaitFor(done, 4000)) return true;
    }

    // Cách 2: bấm mở danh sách rồi bấm vào dòng cần chọn
    const controls = [];
    const add = el => { if (el && el.getClientRects().length > 0 && controls.indexOf(el) < 0) controls.push(el); };
    if (box) {
        xferByText(keys, box).forEach(add);
        box.querySelectorAll('[role="combobox"], .ng-select-container, .k-dropdown-wrap, .k-dropdownlist, .select2-selection, .p-dropdown, .mat-select-trigger, .dropdown-toggle, input').forEach(add);
    }
    xferByText(keys).forEach(add);
    for (const control of controls.slice(0, 5)) {
        for (const click of [xferRealClick, el => el.click()]) {
            click(control);
            const item = await xferWaitFor(() => {
                const list = xferByText([want]).filter(el => el !== control && !control.contains(el));
                return list.find(el => el.closest('[role="option"], li, .ng-option, .k-item, .dropdown-item, .select2-results__option')) || list[list.length - 1];
            }, 1500);
            if (!item) continue;
            xferRealClick(item);
            if (await xferWaitFor(done, 5000)) return true;
        }
    }
    return false;
}
// Không tự chọn được: cho thầy/cô sao chép cấu trúc ô chọn để gửi tác giả sửa đúng
function xferReportFace() {
    const box = xferFaceBox();
    const html = box ? box.outerHTML.replace(/<!--[\s\S]*?-->/g, '').replace(/\s_ng[a-z]+-[a-z0-9-]+(="")?/g, '').replace(/\s+/g, ' ').slice(0, 1900) : 'Không tìm thấy nhãn Mặt đánh giá';
    window.prompt('Tiện ích chưa tự chọn được ô "Mặt đánh giá". Thầy/cô bấm Ctrl+C để chép đoạn dưới, gửi cho tác giả:', html);
}
// Lớp che toàn trang khi đang chép: giáo viên không bấm nhầm được vào SMAS (script vẫn tự bấm được)
// Phông chữ tròn kiểu tiểu học "Baloo 2" (giấy phép SIL OFL), nhúng sẵn nên không cần tải từ mạng
/* ---------- Ghi nhận người cài tiện ích (gửi về Google Trang tính của tác giả) ----------
   Chỉ gửi: mã máy ngẫu nhiên, họ tên + trường (nếu thầy/cô tự nhập), phiên bản. Không gửi dữ liệu học sinh. */
const AI_STAT_URL = 'https://script.google.com/macros/s/AKfycbwM4TtYXeJyZFwShUkZjuokXQH8iA1-XHa7Ru_SscVAb_kiBRyU0Zw_RKt5rIZqtNrgug/exec';

function aiStatSend() {
    if (typeof GM_xmlhttpRequest !== 'function' || !HAS_GM) return;
    let id = GM_getValue('aiStatId', '');
    if (!id) {
        id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        GM_setValue('aiStatId', id);
    }
    const info = GM_getValue('aiStatInfo', null) || {};
    const key = new Date().toDateString() + '|' + currentVersion() + '|' + (info.ten || '') + '|' + (info.truong || '');
    if (GM_getValue('aiStatLast', '') === key) return;          // mỗi ngày chỉ gửi 1 lần
    try {
        GM_xmlhttpRequest({
            method: 'POST',
            url: AI_STAT_URL,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            data: JSON.stringify({ id: id, ten: info.ten || '', truong: info.truong || '', ver: currentVersion() }),
            timeout: 20000,
            onload: r => { if (r.status === 200 && String(r.responseText).trim() === 'ok') GM_setValue('aiStatLast', key); }
        });
    } catch (e) {}
}

// Bắt buộc nhập họ tên + trường mới dùng được tiện ích (chỉ nhập một lần). Trang SMAS vẫn dùng bình thường.
function aiStatRegistered() {
    if (!HAS_GM) return true;
    const info = GM_getValue('aiStatInfo', null);
    return !!(info && info.ten && info.truong);
}

function aiStatStart() {
    if (aiStatRegistered()) { aiStatSend(); return; }
    // Chưa đăng ký: chặn mọi thao tác trên tiện ích (trừ thông báo cập nhật), bấm vào thì hiện bảng nhập
    ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(type => window.addEventListener(type, e => {
        if (aiStatRegistered()) return;
        const t = e.target;
        if (!t || !t.closest || !t.closest('#ai-smas-container') || t.closest('#ai-update-banner')) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (type === 'click') { collapsePanel(); aiStatAsk(); }
    }, true));
    collapsePanel();
    aiStatAsk();
}

function aiStatAsk() {
    if (document.getElementById('ai-stat-box')) return;
    aiLoadKidFont();
    const box = document.createElement('div');
    box.id = 'ai-stat-box';
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;';
    const inp = 'display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:9px 12px;border:2px solid #bcdcff;border-radius:10px;font-size:14px;font-family:inherit;color:#222;background:#fff;';
    box.innerHTML =
        '<div style="width:340px;max-width:92vw;background:#fffdf6;border:4px solid #1480e8;border-radius:18px;overflow:hidden;font-family:' + AI_KID_FONT + ';box-shadow:0 12px 36px rgba(0,0,0,.35);">' +
          '<div style="background:#1470e0;color:#fff;padding:12px;text-align:center;font-size:17px;">👋 Chào Thầy/Cô!</div>' +
          '<div style="padding:14px 18px;font-size:13px;color:#333;line-height:1.5;">' +
            'Thầy/cô vui lòng nhập <b>họ tên và trường</b> để bắt đầu dùng tiện ích của thầy <b>Trần Trọng Kim</b>.' +
            '<input id="ai-stat-ten" maxlength="60" placeholder="Họ và tên (bắt buộc)" style="' + inp + '">' +
            '<input id="ai-stat-truong" maxlength="80" placeholder="Trường (bắt buộc)" style="' + inp + '">' +
            '<div id="ai-stat-err" style="display:none;color:#d33;font-size:12px;margin-top:6px;">Thầy/cô nhập đủ họ tên và trường nhé.</div>' +
            '<div style="font-size:11.5px;color:#777;margin-top:8px;">Thông tin gửi đến tác giả gồm: tên, trường, phiên bản, ngày dùng và một mã máy ngẫu nhiên. Không gửi dữ liệu học sinh.</div>' +
            '<button type="button" id="ai-stat-ok" style="display:block;width:100%;margin-top:12px;padding:10px;border:0;border-radius:20px;background:#1e9e4a;color:#fff;font-size:14px;cursor:pointer;font-family:inherit;">Bắt đầu dùng</button>' +
            '<button type="button" id="ai-stat-close" style="display:block;margin:8px auto 0;border:0;background:none;color:#888;font-size:12px;cursor:pointer;font-family:inherit;text-decoration:underline;">Đóng (chưa dùng tiện ích)</button>' +
          '</div>' +
        '</div>';
    ['keydown', 'keyup', 'keypress'].forEach(t => box.addEventListener(t, e => e.stopPropagation()));
    document.body.appendChild(box);
    box.querySelector('#ai-stat-close').onclick = () => box.remove();
    box.querySelector('#ai-stat-ok').onclick = () => {
        const ten = box.querySelector('#ai-stat-ten').value.trim();
        const truong = box.querySelector('#ai-stat-truong').value.trim();
        if (ten.length < 2 || truong.length < 2) { box.querySelector('#ai-stat-err').style.display = 'block'; return; }
        GM_setValue('aiStatInfo', { ten: ten, truong: truong });
        box.remove();
        aiStatSend();
    };
}

const AI_KID_FONT = "'AiBaloo', 'Arial Rounded MT Bold', 'Segoe UI', Arial, sans-serif";
function aiLoadKidFont() {
    if (window.__aiKidFont || !window.FontFace || !document.fonts) return;
    window.__aiKidFont = true;
    [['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', 'U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB'],
     ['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', 'U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2009, U+200B, U+2010, U+2012-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215']].forEach(f => {
        try {
            const bytes = Uint8Array.from(atob(f[0]), c => c.charCodeAt(0));
            const face = new FontFace('AiBaloo', bytes.buffer, { weight: '400 900', unicodeRange: f[1] });
            face.load().then(x => document.fonts.add(x)).catch(() => {});
        } catch (e) {}
    });
}

function xferBusyKey(e) {
    if (!e.isTrusted || e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r')) return;   // vẫn cho tải lại trang
    e.preventDefault(); e.stopImmediatePropagation();
}
function xferBusy(on, opt) {
    opt = opt || {};
    const old = document.getElementById('ai-xfer-busy');
    if (old) old.remove();
    window.removeEventListener('keydown', xferBusyKey, true);
    if (!on) return;
    aiLoadKidFont();
    const cover = document.createElement('div');
    cover.id = 'ai-xfer-busy';
    cover.style.cssText = 'position:fixed; inset:0; z-index:2147483647; background:rgba(0,0,0,.35); display:flex; align-items:center; justify-content:center; cursor:wait; font-family:Arial,sans-serif;';
    const el = (css, text, id) => {
        const d = document.createElement('div');
        d.style.cssText = css;
        if (text) d.textContent = text;
        if (id) d.id = id;
        return d;
    };
    const box = el('width:420px; max-width:92vw; background:#fffdf6; border:4px solid white; border-radius:26px; overflow:hidden; text-align:center; box-shadow:0 0 0 4px #0d7fe8, 0 22px 55px rgba(0,0,0,.45); line-height:1.4; font-family:' + AI_KID_FONT + ';');
    const fx = document.createElement('style');
    fx.textContent = '@keyframes ai-hourglass { 0% { transform: rotate(0deg); } 40%, 50% { transform: rotate(180deg); } 90%, 100% { transform: rotate(360deg); } }' +
        '@keyframes ai-bar { 0% { background-position: 0 0; } 100% { background-position: 40px 0; } }';

    // Dải màu bút sáp
    const crayons = el('height:9px; background:linear-gradient(90deg,#ff5a5f 0 20%,#ffa62b 20% 40%,#ffd93d 40% 60%,#4cc96b 60% 80%,#3aa8ff 80% 100%);');

    // Phần đầu: logo, tên người hỗ trợ
    const head = el('position:relative; background:linear-gradient(180deg,#0858d8,#1c93f2); color:white; padding:16px 16px 18px;');
    const logo = document.createElement('img');
    logo.src = LOGO_DATA;
    logo.alt = '';
    logo.style.cssText = 'width:66px; height:66px; border-radius:50%; background:white; padding:3px; border:3px solid #ffd93d; box-shadow:0 5px 14px rgba(0,0,0,.25);';
    const deco = (text, css) => el('position:absolute; font-size:30px; ' + css, text);
    head.append(deco('✏️', 'left:26px; top:26px; transform:rotate(-12deg);'), deco('📚', 'right:26px; top:26px; transform:rotate(10deg);'),
        logo,
        el('margin-top:6px; font-size:15px;', '🌟 Thầy giáo 🌟'),
        el('font-size:32px; font-weight:800; letter-spacing:1px; white-space:nowrap; color:#fff36b; text-shadow:0 3px 0 #06409e, 0 6px 10px rgba(0,0,0,.3);', 'TRẦN TRỌNG KIM', 'ai-busy-author'),
        el('margin-top:2px; font-size:17px;', opt.sub || 'đang hỗ trợ Thầy/Cô chép mức đạt'),
        el('display:inline-block; margin-top:9px; padding:4px 16px; border-radius:20px; background:white; font-size:13px; color:#0858d8; box-shadow:0 3px 0 rgba(0,0,0,.18);', opt.badge || 'Môn học → Năng lực đặc thù', 'ai-busy-title'));

    // Phần thân: đồng hồ cát, thanh chạy, bước đang làm
    const body = el('padding:14px 24px 16px;');
    const glass = el('display:inline-block; font-size:44px; line-height:1.2; animation:ai-hourglass 2s ease-in-out infinite;', '⏳', 'ai-busy-glass');
    const track = el('height:14px; margin:10px 0 10px; border-radius:10px; border:2px solid #0d7fe8; background:repeating-linear-gradient(45deg,#3aa8ff 0 10px,#bfe3ff 10px 20px); background-size:28.28px 28.28px; animation:ai-bar 1s linear infinite;');
    body.append(glass, track,
        el('font-size:15px; color:#146c2e; min-height:22px;', '', 'ai-busy-step'),
        el('margin-top:10px; padding:9px 12px; border-radius:14px; background:#fff4cc; border:2px dashed #ffb300; color:#7a4b00; font-size:14px;',
            '🙏 Thầy/cô chờ một chút và không thao tác trên trang SMAS nhé!', 'ai-busy-note'));

    if (opt.cancel) {   // phải chờ Gemini nên luôn có lối thoát
        const stopBtn = document.createElement('button');
        stopBtn.type = 'button';
        stopBtn.id = 'ai-busy-cancel';
        stopBtn.textContent = '✖ Hủy';
        stopBtn.style.cssText = 'margin-top:10px; padding:5px 18px; font-size:12px; border:2px solid #ff8a8f; border-radius:20px; background:white; color:#d63a40; cursor:pointer; font-family:inherit;';
        stopBtn.onclick = opt.cancel;
        body.appendChild(stopBtn);
        cover.style.cursor = 'default';
    }
    box.append(fx, crayons, head, body, el('padding:8px; background:#e8f4ff; border-top:2px solid #cfe6ff; color:#0858d8; font-size:14px;', '🏫 Trường Tiểu học Khánh Bình'));
    cover.appendChild(box);
    document.body.appendChild(cover);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    window.addEventListener('keydown', xferBusyKey, true);
}

// Bảng kết quả: không chặn trang. Hoàn thành thì tự tắt; chưa lưu thì ở lại tới khi bấm ✖ để thầy/cô đọc kịp
function xferResult(ok, msg) {
    const old = document.getElementById('ai-xfer-result');
    if (old) old.remove();
    const card = document.createElement('div');
    card.id = 'ai-xfer-result';
    aiLoadKidFont();
    card.style.cssText = 'position:fixed; top:90px; left:50%; transform:translateX(-50%); z-index:2147483647; width:380px; max-width:92vw; background:white; border-radius:12px; overflow:hidden; text-align:center; box-shadow:0 12px 36px rgba(0,0,0,.35); line-height:1.4; font-family:' + AI_KID_FONT + ';';
    const head = document.createElement('div');
    head.textContent = ok ? '✅ HOÀN THÀNH' : (/nhận xét/.test(msg) ? '⚠️ CHƯA XONG' : '⚠️ CHƯA LƯU');
    head.style.cssText = 'padding:10px 34px; font-size:18px; font-weight:bold; color:white; background:' + (ok ? 'linear-gradient(135deg,#0858d8,#0d7fe8)' : '#b35c00') + ';';
    const body = document.createElement('div');
    body.textContent = msg.replace(/^(✅|⚠️)\s*/, '');
    body.style.cssText = 'padding:12px 16px; font-size:13px; color:#333;';
    const close = document.createElement('span');
    close.textContent = '✖';
    close.style.cssText = 'position:absolute; top:9px; right:12px; color:white; cursor:pointer; font-size:15px;';
    close.onclick = () => card.remove();
    card.append(head, body, close);
    document.body.appendChild(card);
    if (ok) setTimeout(() => card.remove(), msg.indexOf('Lưu ý') >= 0 ? 8000 : 3000);
}

async function xferWaitFor(test, ms) {
    const start = Date.now();
    while (Date.now() - start < ms) {
        const v = test();
        if (v) return v;
        await sleep(300);
    }
    return null;
}
// Bảng Năng lực đặc thù đã tải xong chưa (đúng trang, đúng số cột, đúng kỳ, dữ liệu đứng yên 2 giây)
async function xferWaitNldt(mode, khoi, ms) {
    let sig = null, since = 0;
    return xferWaitFor(() => {
        const text = document.body.innerText || document.body.textContent || '';
        if (!/Trong cột\s+NL\s*\d/i.test(text) || xferRows().length === 0) return null;
        const all = xferPlanAll(mode === 'GK' ? 2 : (khoi === '12' ? 8 : 10), khoi, true);
        if (all.error || all.term !== mode) return null;
        const now = xferSignature();
        if (now !== sig) { sig = now; since = Date.now(); return null; }
        return Date.now() - since >= 2000 ? all : null;
    }, ms);
}
function xferFindSave() {
    const found = xferByText(['luu']);
    const buttons = Array.from(new Set(found.map(el => el.closest('button,a') || el)));
    return buttons.length === 1 && !buttons[0].disabled ? buttons[0] : null;
}
// Trả về { saved, msg }. Chỉ bấm Lưu khi mọi thứ khớp hoàn toàn.
async function xferAutoRun(mode, khoi) {
    const pageText = () => document.body.innerText || document.body.textContent || '';
    const stop = msg => ({ saved: false, msg: '⚠️ ' + msg });
    const hasTabs = () => XFER_BY_KHOI[khoi].some(n => xferFindTab(n));
    setStatus('⏳ Đang mở "' + XFER_FACE_SUBJECT + '"...');
    const onSubjects = () => !/Trong cột\s+(NL|PC)\s*\d/i.test(pageText()) && XFER_BY_KHOI[khoi].filter(n => xferFindTab(n)).length >= 2;
    if (!await xferSwitchFace(XFER_FACE_SUBJECT, onSubjects)) {
        xferBusy(false);
        xferReportFace();
        setStatus('👉 Thầy/cô chọn "Mặt đánh giá" = ' + XFER_FACE_SUBJECT + ', tiện ích sẽ chạy tiếp.');
        if (!await xferWaitFor(hasTabs, 60000)) return stop('Không thấy thẻ môn học. Chưa ghi gì.');
        xferBusy(true);
    }
    const r = await xferCaptureAll(mode, khoi);
    const lack = [];
    if (r.failed.length) lack.push('Không mở được: ' + r.failed.join(', ') + '.');
    if (r.empty.length) lack.push('Chưa có mức đạt: ' + r.empty.join(', ') + '.');
    if (r.missing.length) lack.push('Không thấy thẻ môn: ' + r.missing.join(', ') + '.');
    if (r.failed.length || r.done.length === 0) return stop((lack.join(' ') || 'Không lấy được môn nào.') + ' Chưa ghi gì, hãy thử lại.');

    await sleep(1500);   // chờ bảng môn đầu tiên tải xong rồi mới chuyển mặt đánh giá
    setStatus('⏳ Đang mở "' + XFER_FACE_NLDT + '"...');
    const switched = await xferSwitchFace(XFER_FACE_NLDT, () => /Trong cột\s+NL\s*\d/i.test(pageText()));
    let all = switched ? await xferWaitNldt(mode, khoi, 20000) : null;
    if (!all) {
        xferBusy(false);
        if (!switched) xferReportFace();
        setStatus('👉 Thầy/cô chọn "Mặt đánh giá" = ' + XFER_FACE_NLDT + ', tiện ích sẽ ghi tiếp.');
        all = await xferWaitNldt(mode, khoi, 60000);
    }
    if (!all) return stop('Không thấy bảng Năng lực đặc thù đúng số cột của khối. Chưa ghi gì.');
    if (!document.getElementById('ai-xfer-busy')) xferBusy(true);

    const res = await xferExecuteAll(all);
    if (all.skipped.length) lack.push('Chưa ghi (thiếu mức đạt môn): ' + all.skipped.join(', ') + '.');
    if (res.nomatch.size) lack.push('Không khớp tên: ' + Array.from(res.nomatch).join(', ') + '.');
    if (res.failed) lack.push('Lỗi ' + res.failed + ' ô.');
    const done = '✅ Đã ghi ' + res.written + ' ô ' + (mode === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + '.';
    if (lack.length) return stop('Đã ghi ' + res.written + ' ô nhưng CHƯA LƯU. ' + lack.join(' ') + ' Thầy/cô kiểm tra rồi tự bấm Lưu.');
    if (res.written === 0) return { saved: true, msg: '✅ Đã ghi 0 ô: mức đạt trên SMAS đã đúng sẵn, không cần lưu.' };
    const save = xferFindSave();
    if (!save) return stop(done.slice(2) + ' Không tìm được nút Lưu, thầy/cô tự bấm Lưu.');
    await sleep(500);
    xferRealClick(save);
    return { saved: true, msg: done + ' Đã Lưu.' + (r.same.length ? ' Lưu ý: môn ' + r.same.join(', ') + ' có mức đạt giống hệt môn lấy trước.' : '') };
}

// Bước 2: lập kế hoạch ghi (chưa ghi gì)
function xferPlan(colIdx, term, sourceNames, rule, overwrite) {
    const st = loadXfer();
    const sources = sourceNames.filter(n => st.subjects[n] && st.subjects[n][term]);
    if (sources.length === 0) return { error: 'Chưa có mức đạt ' + (term === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ' của môn đã chọn. Hãy làm Bước 1 (đúng kỳ) hoặc tick môn ở mục "Lấy từ môn".' };

    // tra cứu theo tên học sinh (không theo số thứ tự, tránh lệch khi danh sách khác nhau)
    const maps = {};
    sources.forEach(n => {
        const m = {}, dup = {};
        st.subjects[n][term].rows.forEach(r => { const k = normName(r.name); if (k in m) dup[k] = true; m[k] = r.val; });
        Object.keys(dup).forEach(k => { m[k] = null; });   // trùng tên: không tự đoán
        maps[n] = m;
    });

    const items = [];
    xferRows().forEach(o => {
        const cell = o.cells[colIdx];
        const input = cell && cell.querySelector('input');
        const name = (o.cells[1].innerText || '').trim();
        const key = normName(name);
        const item = { stt: (o.cells[0].innerText || '').trim(), name: name, input: input, src: {}, newVal: '', existing: input ? (input.value || '').trim().toUpperCase() : '', action: '' };
        if (!input) { item.action = 'noinput'; items.push(item); return; }
        const vals = [];
        sources.forEach(n => { const v = maps[n][key]; if (v) { item.src[n] = v; vals.push(XFER_CONVERT[v]); } });
        if (vals.length === 0) { item.action = 'nomatch'; items.push(item); return; }
        item.newVal = vals.reduce((a, b) => (rule === 'max' ? (XFER_RANK[b] > XFER_RANK[a] ? b : a) : (XFER_RANK[b] < XFER_RANK[a] ? b : a)));
        if (item.existing && item.existing === item.newVal) item.action = 'same';
        else if (item.existing && !overwrite) item.action = 'keep';
        else item.action = 'write';
        items.push(item);
    });
    return { items: items, sources: sources };
}

function xferSetValue(input, val) {
    input.focus();
    try {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(input, val);
    } catch (e) { input.value = val; }
    ['keydown', 'keypress', 'input', 'keyup', 'change', 'blur'].forEach(ev => {
        input.dispatchEvent(new Event(ev, { bubbles: true, cancelable: true }));
    });
}
async function xferExecute(plan) {
    let n = 0, fail = 0;
    for (const it of plan.items) {
        if (it.action !== 'write') continue;
        xferSetValue(it.input, it.newVal);
        if ((it.input.value || '').toUpperCase() === it.newVal) n++; else fail++;
        await sleep(40);
    }
    return { written: n, failed: fail };
}

// ===== Ghi 1 lượt tất cả năng lực đặc thù =====
// Các cột năng lực cùng một kỳ là một dãy cột có ô nhập nằm liền nhau (hai đầu là cột tên / cột nhận xét),
// nên thầy/cô bấm vào ô bất kỳ trong dãy đều xác định được cột đầu tiên (Ngôn ngữ).
function xferPlanAll(pickIdx, khoi, overwrite) {
    const comps = khoi === '12' ? XFER_COMPS.filter(c => c !== "Công nghệ" && c !== "Tin học") : XFER_COMPS;
    const rows = xferRows();
    const hasInput = i => i >= 0 && rows.some(o => o.cells[i] && o.cells[i].querySelector('input'));
    if (!hasInput(pickIdx)) return { error: 'Cột đã chọn không có ô nhập mức đạt. Hãy chọn lại.' };
    let start = pickIdx, end = pickIdx;
    while (hasInput(start - 1)) start--;
    while (hasInput(end + 1)) end++;
    const count = end - start + 1;
    if (count !== comps.length) return { error: 'Bảng có ' + count + ' cột năng lực liền nhau nhưng khối đang chọn cần ' + comps.length + ' cột. Hãy kiểm tra ô "Khối" ở Bước 1 và chọn lại cột. Chưa ghi gì.' };

    const headers = comps.map((c, i) => { const cell = rows[0].cells[start + i]; return xferHeaderText(cell.cellIndex); });
    const wrong = comps.filter((c, i) => { const d = xferDetectComp(headers[i]); return d && d !== c; });
    if (wrong.length) return { error: 'Thứ tự cột trên SMAS không như dự kiến (cột ' + wrong.join(', ') + '). Chưa ghi gì, hãy dùng "Xem trước" để ghi từng cột.' };

    const h = normName(headers[0]);
    const term = h.indexOf('cuoi') >= 0 ? 'CK' : h.indexOf('giua') >= 0 ? 'GK' : (start === 2 ? 'GK' : 'CK');
    const st = loadXfer();
    const plans = [], skipped = [];
    comps.forEach((comp, i) => {
        const sources = (COMP_SOURCES[comp] || []).filter(n => st.subjects[n] && st.subjects[n][term]);
        if (sources.length === 0) { skipped.push(comp); return; }
        const plan = xferPlan(start + i, term, sources, 'min', overwrite);
        if (plan.error) { skipped.push(comp); return; }
        plan.comp = comp; plan.col = start + i;
        plans.push(plan);
    });
    if (plans.length === 0) return { error: 'Chưa lấy mức đạt ' + (term === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ' của môn nào. Làm Bước 1 (đúng kỳ) trước.' };
    return { term: term, plans: plans, skipped: skipped };
}

async function xferExecuteAll(all) {
    const res = { written: 0, failed: 0, nomatch: new Set(), done: [] };
    for (const plan of all.plans) {
        setStatus('✍️ Đang ghi năng lực ' + plan.comp + '...');
        const r = await xferExecute(plan);
        res.written += r.written; res.failed += r.failed;
        plan.items.forEach(it => { if (it.action === 'nomatch') res.nomatch.add(it.name); });
        res.done.push(plan.comp);
    }
    // Ghi xong không lỗi: xóa mức đạt đã dùng để khỏi lẫn sang lớp/lần sau
    if (!res.failed) {
        const st = loadXfer();
        all.plans.forEach(p => p.sources.forEach(n => {
            if (!st.subjects[n]) return;
            delete st.subjects[n][all.term];
            if (!st.subjects[n].GK && !st.subjects[n].CK) delete st.subjects[n];
        }));
        saveXfer(st);
    }
    return res;
}

// Mô tả cấu trúc bảng (không có tên học sinh) để gửi tác giả khi cần chỉnh
function xferDump() {
    const lines = [];
    const rows = xferRows();
    lines.push('Trang: ' + location.hostname + location.pathname);
    if (rows.length === 0) { lines.push('Không thấy dòng học sinh nào.'); return lines.join('\n'); }
    const first = rows[0];
    lines.push('Số dòng học sinh: ' + rows.length + ' | số ô mỗi dòng: ' + first.cells.length);
    const table = first.row.closest('table');
    const trs = Array.from(table.querySelectorAll('tr')).filter(r => r.getClientRects().length > 0);
    const occ = [];
    let r = 0;
    for (const tr of trs) {
        if (tr === first.row) break;
        occ[r] = occ[r] || [];
        let c = 0;
        const parts = [];
        Array.from(tr.children).forEach(cell => {
            while (occ[r][c]) c++;
            const cs = cell.colSpan || 1, rs = cell.rowSpan || 1;
            for (let i = 0; i < rs; i++) { occ[r + i] = occ[r + i] || []; for (let j = 0; j < cs; j++) occ[r + i][c + j] = true; }
            parts.push('[c' + (c + 1) + (cs > 1 ? '..' + (c + cs) : '') + (rs > 1 ? ' hàng' + rs : '') + '] ' + (cell.innerText || cell.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40));
            c += cs;
        });
        lines.push('Tiêu đề hàng ' + (r + 1) + ': ' + parts.join(' | '));
        r++;
    }
    rows.slice(0, 2).forEach((o, k) => {
        const parts = [];
        Array.from(o.cells).forEach((cell, i) => {
            let d;
            if (i < 2) d = '(ẩn)';
            else {
                const inp = cell.querySelector('input');
                if (inp) d = 'ô nhập(maxlength=' + (inp.getAttribute('maxlength') || '-') + ', giá trị=' + (inp.value || '').slice(0, 3) + ')';
                else if (cell.querySelector('textarea')) d = 'textarea';
                else if (cell.querySelector('select')) d = 'select';
                else d = 'chữ(' + (cell.innerText || '').trim().length + ' ký tự)';
            }
            parts.push('[' + (i + 1) + '] ' + d);
        });
        lines.push('Dòng học sinh ' + (k + 1) + ': ' + parts.join(' '));
    });
    return lines.join('\n');
}

/* ============================== GIAO DIỆN ============================== */
function createAIPanel() {
    if (document.getElementById('ai-smas-container')) return;
    const container = document.createElement('div');
    container.id = 'ai-smas-container';
    container.style = 'position:fixed; top:10px; right:15px; z-index:2147483647; font-family:Arial;';

    const panel = document.createElement('div');
    panel.id = 'ai-smas-panel';
    panel.style = 'background:white; border-style:solid; border-width:2px 7px; border-color:#0858d8 #0d7fe8 #0858d8 #0858d8; padding:10px; border-radius:10px; width:310px; box-sizing:border-box; max-height:calc(100vh - 75px); overflow-y:auto; box-shadow:0 0 20px rgba(0,0,0,0.5); color:black; display:none; clear:both;';

    const toggleBtn = document.createElement('button');
    toggleBtn.title = 'SMAS Tự Động';
    toggleBtn.style = 'width:50px; height:50px; border-radius:12px; background:transparent; border:none; cursor:pointer; box-shadow:0 2px 10px rgba(0,0,0,0.4); float:right; padding:0; overflow:hidden;';
    const logoImg = document.createElement('img');
    logoImg.src = LOGO_DATA;
    logoImg.alt = 'AI';
    logoImg.style = 'width:100%; height:100%; display:block; object-fit:cover;';
    logoImg.onerror = () => {      // nếu trang chặn ảnh thì hiện chữ AI
        logoImg.remove();
        toggleBtn.innerText = 'AI';
        toggleBtn.style.background = '#28a745';
        toggleBtn.style.color = 'white';
        toggleBtn.style.fontWeight = 'bold';
    };
    toggleBtn.appendChild(logoImg);

    // Khung trạng thái nhỏ dưới logo (hiện khi bảng đang thu gọn)
    const mini = document.createElement('div');
    mini.id = 'ai-mini';
    mini.style = 'display:none; clear:both; float:right; margin-top:5px; max-width:230px; background:white; color:#222; border:1px solid #0858d8; border-radius:6px; padding:4px 8px; font-size:11px; box-shadow:0 2px 8px rgba(0,0,0,0.3);';

    const panelHTML = `
        <h3 style="position:sticky; top:-10px; z-index:5; display:flex; align-items:center; justify-content:center; box-sizing:border-box; height:34px; margin:-10px -10px 6px; background:linear-gradient(90deg,#0858d8,#0d7fe8); color:white; font-size:14px; border-radius:0;"><img id="ai-logo-head" style="display:none; height:22px; width:22px; vertical-align:middle; margin-right:6px; border-radius:5px;">SMAS TỰ ĐỘNG</h3>

        <select id="ai-category" style="width:100%; padding:6px; border-radius:5px; border:1px solid #ccc; font-size:13px; cursor:pointer; font-weight:bold; color:#333;">
            <option value="${SUBJECT_KNTT}">${SUBJECT_KNTT}</option>
            <option value="Phẩm chất">Phẩm chất</option>
            <option value="Năng lực chung">Năng lực chung</option>
            <option value="Năng lực đặc thù (Lớp 1,2)">Năng lực đặc thù (Lớp 1,2,)</option>
            <option value="Năng lực đặc thù (Lớp 3,4,5)">Năng lực đặc thù (Lớp 3,4,5)</option>
        </select>

        <div id="ai-comp-grade-box" style="display:none; margin-top:6px; font-size:12px; font-weight:bold; color:#333;">
            Học sinh đang học:
            <select id="ai-comp-grade" style="padding:4px; border-radius:4px; border:1px solid #ccc; font-size:12px;"></select>
        </div>

        <div id="ai-subject-box" style="display:none; margin-top:6px; border:1px solid #ddd; padding:6px; border-radius:5px; background:#f1f8f3;">
            <div style="display:flex; gap:4px; margin-bottom:5px; align-items:center;">
                <select id="ai-grade" style="width:66px; padding:4px; border-radius:4px; border:1px solid #ccc; font-size:12px;">
                    <option value="1">Lớp 1</option>
                    <option value="2">Lớp 2</option>
                    <option value="3">Lớp 3</option>
                    <option value="4">Lớp 4</option>
                    <option value="5">Lớp 5</option>
                </select>
                <select id="ai-subject" style="flex:1; min-width:0; padding:4px; border-radius:4px; border:1px solid #ccc; font-size:12px; font-weight:bold;"></select>
            </div>
            <div style="display:flex; gap:4px; margin-bottom:5px;">
                <button type="button" id="ai-lesson-all" style="flex:1; padding:4px; font-size:11px; border:1px solid #28a745; background:white; color:#28a745; border-radius:4px; cursor:pointer;">✔ Chọn tất cả bài</button>
                <button type="button" id="ai-lesson-none" style="flex:1; padding:4px; font-size:11px; border:1px solid #999; background:white; color:#555; border-radius:4px; cursor:pointer;">✖ Bỏ chọn</button>
            </div>
            <div id="ai-lessons" style="max-height:100px; overflow-y:auto; background:white; border:1px solid #ddd; border-radius:4px; padding:4px; font-size:12px;"></div>
            <div id="ai-lesson-count" style="font-size:11px; color:#666; margin-top:3px;">Chưa chọn bài (nhận xét chung).</div>
        </div>

        <div style="margin:6px 0; display:flex; align-items:center; gap:4px; border:1px solid #ddd; padding:4px 8px; border-radius:5px; background:#f9f9f9;">
            <input type="radio" id="m-gk" name="ai-mode" value="GK"> <label for="m-gk" style="font-size:12px; cursor:pointer;">Giữa kỳ</label>
            <input type="radio" id="m-ck" name="ai-mode" value="CK" checked style="margin-left:10px;"> <label for="m-ck" style="font-size:12px; cursor:pointer;">Cuối kỳ</label>
        </div>
        <textarea id="ai-user-prompt" style="width:100%; height:38px; margin-bottom:6px; font-size:12px; box-sizing:border-box;" placeholder="Ghi chú thêm nội dung khen/nhắc nhở..."></textarea>
        <button id="btn-run-auto" style="width:100%; padding:9px; background:#28a745; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">🚀 BẮT ĐẦU GHI</button>
        <p id="ai-stt" style="font-size:11px; margin:5px 0; text-align:center; color:blue;">Sẵn sàng!</p>

        <div style="margin-top:4px; padding-top:4px; border-top:1px dashed #ccc; font-size:12px; font-weight:bold; color:#146c2e;">Chọn khối:
                <select id="ai-xfer-khoi" style="padding:4px; font-size:12px; margin-left:4px; cursor:pointer; border:1px solid #ccc; border-radius:4px;">
                    <option value="12">Lớp 1, 2</option>
                    <option value="345">Lớp 3, 4, 5</option>
                </select>
            </div>
        <details id="ai-xfer" style="font-size:11px; margin-top:4px;">
            <summary style="list-style:none; text-align:center; cursor:pointer; color:white; background:#146c2e; font-weight:bold; padding:8px 6px; border-radius:5px; margin-bottom:4px;">🔁 Chép mức đạt môn học → năng lực đặc thù</summary>
            <div style="margin:6px 0 3px; color:#555;">Chọn <b>Giữa kỳ</b> hoặc <b>Cuối kỳ</b> ở trên, kiểm tra khối rồi bấm nút bên dưới. Tiện ích tự chép và <b>Lưu</b>.</div>
            <button type="button" id="ai-xfer-all" style="width:100%; margin:4px 0; padding:5px; font-size:11px; background:#0d6efd; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">⚡ Tự chép mức đạt và Lưu</button>
            <div id="ai-xfer-saved" style="color:#666; margin:3px 0;">Chưa lấy môn nào.</div>
            <div id="ai-xfer-step2" style="display:none;">
            <div style="margin:6px 0 3px; color:#555;"><b>Bước 2</b> (ở trang Năng lực đặc thù): <b>bấm chọn cột đích</b> (1 ô năng lực bất kỳ của kỳ cần ghi), rồi bấm <b>Ghi luôn</b> để ghi tất cả năng lực.</div>
            <div style="display:flex; gap:4px;">
                <select id="ai-xfer-comp" style="display:none; flex:1; min-width:0; padding:4px; font-size:11px; border:1px solid #ccc; border-radius:4px;"></select>
                <select id="ai-xfer-term" style="display:none;"><option value="GK">Giữa kỳ</option><option value="CK">Cuối kỳ</option></select>
            </div>
            <div id="ai-xfer-col" style="color:#444; margin:4px 0;"></div>
            <button type="button" id="ai-xfer-pick" style="width:100%; padding:5px; font-size:11px; background:#fff3cd; color:#664d03; border:1px solid #e0a800; border-radius:4px; cursor:pointer; font-weight:bold;">🎯 Chọn cột đích (bấm vào 1 ô trong đúng cột)</button>
            <div style="margin:6px 0 2px; color:#555;">Lấy từ môn:</div>
            <div id="ai-xfer-srcs" style="background:white; border:1px solid #eee; border-radius:4px; padding:3px 5px; min-height:18px;"></div>
            <label style="display:flex; align-items:center; gap:5px; color:#555; margin:3px 0; cursor:pointer;"><input type="checkbox" id="ai-xfer-overwrite" checked> Ghi đè cả ô đã có mức</label>
            <div style="color:#888; margin:2px 0 4px;">Quy đổi: T→T, H→Đ, C→C. Ghép theo <b>tên học sinh</b>.</div>
            <div style="display:flex; gap:4px;">
                <button type="button" id="ai-xfer-write" style="flex:1; padding:5px; font-size:11px; font-weight:bold; background:#28a745; color:white; border:none; border-radius:4px; cursor:pointer;">✅ Ghi luôn</button>
                <button type="button" id="ai-xfer-preview-btn" style="flex:1; padding:5px; font-size:11px; background:#007bff; color:white; border:none; border-radius:4px; cursor:pointer;">👁 Xem trước</button>
                <button type="button" id="ai-xfer-clear" style="padding:5px 8px; font-size:11px; background:white; color:#555; border:1px solid #999; border-radius:4px; cursor:pointer;">🗑 Xóa đã lấy</button>
            </div>
            <div id="ai-xfer-preview" style="display:none; margin-top:6px; border:1px solid #ddd; border-radius:4px; padding:4px; background:#fafafa;"></div>
            <button type="button" id="ai-xfer-dump" style="width:100%; margin-top:6px; padding:4px; font-size:10px; background:white; color:#777; border:1px dashed #bbb; border-radius:4px; cursor:pointer;">📋 Sao chép cấu trúc bảng (gửi tác giả nếu ghi sai cột)</button>
            <textarea id="ai-xfer-dump-box" readonly style="display:none; width:100%; height:70px; margin-top:4px; font-size:10px; box-sizing:border-box;"></textarea>
            </div>
        </details>

        <details id="ai-more" style="font-size:11px; border-top:1px dashed #ccc; padding-top:4px;">
            <summary style="cursor:pointer; color:#555;">⚙️ Tùy chọn / ghi thủ công</summary>
            <label style="display:flex; align-items:center; gap:6px; color:#555; margin:6px 0; cursor:pointer;">
                <input type="checkbox" id="ai-auto-send" checked> Tự động dán &amp; gửi sang Gemini
            </label>
            <label style="display:flex; align-items:center; gap:6px; color:#555; margin:4px 0; cursor:pointer;">
                <input type="checkbox" id="ai-hide-gemini" checked> Ẩn Gemini (chạy ở tab nền)
            </label>
            <label style="display:flex; align-items:center; gap:6px; color:#555; margin:4px 0; cursor:pointer;">
                <input type="checkbox" id="ai-auto-close" checked> Tự đóng cửa sổ Gemini khi xong
            </label>
            <label style="display:flex; align-items:center; gap:6px; color:#555; margin:4px 0; cursor:pointer;">
                <input type="checkbox" id="ai-auto-delete" checked> Tự xóa cuộc trò chuyện trên Gemini
            </label>
            <label style="display:flex; align-items:center; gap:6px; color:#555; margin:4px 0 6px; cursor:pointer;">
                <input type="checkbox" id="ai-auto-collapse" checked> Tự thu gọn bảng khi xong
            </label>
            <textarea id="ai-prompt-box" readonly style="display:none; width:100%; height:50px; font-size:11px; box-sizing:border-box;" placeholder="Nội dung gửi Gemini"></textarea>
            <div style="color:#555; margin:4px 0;">Nếu không tự ghi: bấm <b>Sao chép</b> dưới câu trả lời của Gemini, dán vào ô này:</div>
            <textarea id="ai-paste-result" style="width:100%; height:45px; font-size:11px; box-sizing:border-box;" placeholder="Dán nhận xét từ Gemini vào đây..."></textarea>
            <button id="btn-write-manual" type="button" style="width:100%; padding:6px; margin-top:3px; background:#007bff; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold; font-size:12px;">✍️ GHI VÀO SMAS</button>
        </details>

        <div id="ai-footer" style="position:sticky; bottom:-10px; z-index:5; background:linear-gradient(90deg,#0858d8,#0d7fe8); margin:4px -10px -10px; padding:4px 10px; font-size:10px; line-height:13px; font-weight:bold; color:white; border-radius:0;">
            <div style="text-align:center; color:white;">Trường Tiểu học Khánh Bình</div>
            <div id="ai-footer-row" style="display:flex; justify-content:space-between; align-items:center;">
                <span>Trần Trọng Kim</span>
                <span>096 45678 06</span>
            </div>
        </div>
    `;

    // Hiệu ứng khi đưa chuột vào nút, ô chọn
    const fx = document.createElement('style');
    fx.textContent = `
        #ai-smas-container button, #ai-smas-container select, #ai-smas-container summary, #ai-smas-container label {
            transition: transform .15s, box-shadow .15s, filter .15s, background-color .15s;
        }
        #ai-smas-container button:not(:disabled):hover {
            transform: translateY(-2px); filter: brightness(1.1) saturate(1.15);
            box-shadow: 0 4px 10px rgba(8,88,216,.4) !important;
        }
        #ai-smas-container button:not(:disabled):active {
            transform: translateY(0) scale(.97); box-shadow: 0 1px 3px rgba(0,0,0,.3) !important;
        }
        #ai-smas-container select:hover, #ai-smas-container textarea:hover {
            box-shadow: 0 0 0 2px rgba(8,88,216,.45);
        }
        #ai-xfer > summary::-webkit-details-marker { display: none; }
        #ai-smas-container summary:hover { filter: brightness(1.2); box-shadow: 0 3px 8px rgba(0,0,0,.25); }
        #ai-smas-container label:hover { background-color: #e3efff; border-radius: 4px; }
        #ai-smas-container input[type="radio"], #ai-smas-container input[type="checkbox"] { cursor: pointer; }
    `;
    container.appendChild(fx);
    container.appendChild(toggleBtn);
    mini.title = 'Bấm để ẩn thông báo';
    mini.onclick = () => { mini.style.display = 'none'; };
    container.appendChild(mini);
    document.body.appendChild(container);   // hiện logo trước
    setHTML(panel, panelHTML);
    const verEl = document.createElement('div');
    verEl.style = 'font-size:9px; color:#dbeafe; font-weight:normal;';
    verEl.textContent = 'bản ' + currentVersion();
    const footRow = panel.querySelector('#ai-footer-row');
    if (footRow) footRow.insertBefore(verEl, footRow.lastElementChild);
    else panel.appendChild(verEl);
    container.appendChild(panel);

    const headLogo = document.getElementById('ai-logo-head');
    if (headLogo) { headLogo.src = LOGO_DATA; headLogo.style.display = 'inline-block'; }

    toggleBtn.onclick = () => {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        mini.style.display = 'none';
    };

    // --- Lớp -> Môn học -> danh sách bài học (sách Kết nối tri thức) ---
    const categoryEl = document.getElementById('ai-category');
    const gradeEl = document.getElementById('ai-grade');
    const subjectEl = document.getElementById('ai-subject');
    const lessonsEl = document.getElementById('ai-lessons');
    const subjectBox = document.getElementById('ai-subject-box');
    const countEl = document.getElementById('ai-lesson-count');
    const btnAll = document.getElementById('ai-lesson-all');
    const btnNone = document.getElementById('ai-lesson-none');

    const clearNode = el => { while (el.firstChild) el.removeChild(el.firstChild); };

    function updateCount() {
        const n = getSelectedLessons().length;
        countEl.innerText = n === 0 ? "Chưa chọn bài (nhận xét chung)." : `Đã chọn ${n} bài/mục.`;
    }

    function fillLessons() {
        clearNode(lessonsEl);
        const groups = getLessonGroups(subjectEl.value, gradeEl.value);
        const has = groups.length > 0;
        btnAll.style.display = has ? '' : 'none';
        btnNone.style.display = has ? '' : 'none';
        if (!has) {
            const note = document.createElement('div');
            note.style = 'color:#888; font-size:11px; padding:2px;';
            note.textContent = 'Môn này chưa có danh sách bài, tiện ích sẽ nhận xét chung.';
            lessonsEl.appendChild(note);
        }

        groups.forEach(g => {
            const gWrap = document.createElement('div');
            gWrap.style = 'margin-bottom:6px;';

            const gLabel = document.createElement('label');
            gLabel.style = 'display:flex; align-items:flex-start; gap:5px; font-weight:bold; color:#28a745; cursor:pointer; margin-bottom:2px;';
            const gCheck = document.createElement('input');
            gCheck.type = 'checkbox';
            gCheck.style = 'margin-top:2px;';
            gLabel.appendChild(gCheck);
            gLabel.appendChild(document.createTextNode(g.group));
            gWrap.appendChild(gLabel);

            const childChecks = [];
            g.items.forEach(item => {
                const row = document.createElement('label');
                row.style = 'display:flex; align-items:flex-start; gap:5px; padding-left:16px; cursor:pointer; margin-bottom:2px; color:#222;';
                const c = document.createElement('input');
                c.type = 'checkbox';
                c.className = 'ai-lesson';
                c.value = item;
                c.style = 'margin-top:2px;';
                c.onchange = () => {
                    gCheck.checked = childChecks.every(x => x.checked);
                    updateCount();
                };
                childChecks.push(c);
                row.appendChild(c);
                row.appendChild(document.createTextNode(item));
                gWrap.appendChild(row);
            });

            gCheck.onchange = () => {
                childChecks.forEach(x => x.checked = gCheck.checked);
                updateCount();
            };
            lessonsEl.appendChild(gWrap);
        });
        updateCount();
    }

    // Điền danh sách môn theo lớp (nhớ môn đã chọn lần trước nếu lớp đó có môn này)
    function fillSubjects() {
        const prev = subjectEl.value || bus.get('lastSubject', '');
        clearNode(subjectEl);
        (SUBJECTS_BY_GRADE[gradeEl.value] || []).forEach(name => {
            const o = document.createElement('option');
            o.value = name;
            o.textContent = name;
            subjectEl.appendChild(o);
        });
        if (prev && Array.from(subjectEl.options).some(o => o.value === prev)) subjectEl.value = prev;
        fillLessons();
    }

    function setAllLessons(state) {
        lessonsEl.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = state);
        updateCount();
    }

    const compGradeEl = document.getElementById('ai-comp-grade');
    const fillCompGrades = () => {
        const isComp = categoryEl.value.includes('Năng lực đặc thù');
        document.getElementById('ai-comp-grade-box').style.display = isComp ? 'block' : 'none';
        if (!isComp) return;
        const grades = categoryEl.value.includes('1,2') ? ['1', '2'] : ['3', '4', '5'];
        compGradeEl.textContent = '';
        grades.forEach(g => { const o = document.createElement('option'); o.value = g; o.textContent = 'Lớp ' + g; compGradeEl.appendChild(o); });
        const saved = String(bus.get('lastCompGrade', ''));
        if (grades.includes(saved)) compGradeEl.value = saved;
    };
    compGradeEl.onchange = () => bus.set('lastCompGrade', compGradeEl.value);

    categoryEl.onchange = () => {
        fillCompGrades();
        const on = isSubjectWithGrade(categoryEl.value);
        subjectBox.style.display = on ? 'block' : 'none';
        if (on && subjectEl.options.length === 0) fillSubjects();
    };
    gradeEl.onchange = () => { bus.set('lastGrade', gradeEl.value); fillSubjects(); };
    subjectEl.onchange = () => { bus.set('lastSubject', subjectEl.value); fillLessons(); };
    btnAll.onclick = () => setAllLessons(true);
    btnNone.onclick = () => setAllLessons(false);

    // Khôi phục lớp đã chọn lần trước
    const savedGrade = bus.get('lastGrade', '3');
    if (['1', '2', '3', '4', '5'].includes(String(savedGrade))) gradeEl.value = String(savedGrade);
    fillSubjects();
    categoryEl.onchange(); // hiện ô chọn lớp/môn theo mục mặc định

    // --- Chép mức đạt môn học -> năng lực đặc thù ---
    const xComp = document.getElementById('ai-xfer-comp');
    const xTerm = document.getElementById('ai-xfer-term');
    const xCol = document.getElementById('ai-xfer-col');
    const xSrcs = document.getElementById('ai-xfer-srcs');
    const xSaved = document.getElementById('ai-xfer-saved');
    const xPrev = document.getElementById('ai-xfer-preview');
    const clearNodeX = el => { while (el.firstChild) el.removeChild(el.firstChild); };
    const compLabel = () => xComp.value ? 'năng lực ' + xComp.value : 'cột đã chọn';
    { const o = document.createElement('option'); o.value = ''; o.textContent = '— Cột này là năng lực nào? —'; xComp.appendChild(o); }
    XFER_COMPS.forEach(n => { const o = document.createElement('option'); o.value = n; o.textContent = 'Năng lực ' + n; xComp.appendChild(o); });
    // Bước 2 không chọn kỳ: kỳ được suy ra từ mức đạt môn học mà thầy/cô tick (mỗi mục ghi rõ giữa kỳ hay cuối kỳ)
    const termOfTicked = () => {
        const ts = Array.from(new Set(Array.from(xSrcs.querySelectorAll('input:checked')).map(i => i.dataset.term)));
        return ts.length === 1 ? ts[0] : '';
    };
    const syncTerm = () => { const t = termOfTicked(); if (t) xTerm.value = t; };

    // Cột đích do thầy/cô tự bấm chọn thủ công cho từng lần ghi (không nhớ lại, tránh ghi nhầm kỳ)
    let curPick = null;
    function loadPick() { return curPick; }
    function refreshXferCol() {
        const p = loadPick();
        xCol.textContent = p ? ('Cột đích: cột thứ ' + (p.index + 1) + (p.text ? ' (' + p.text + ')' : '') + '. Bấm nút bên dưới nếu muốn chọn lại.')
                             : 'Cột đích: CHƯA CHỌN. Hãy bấm nút bên dưới rồi bấm vào 1 ô trong đúng cột cần ghi.';
        xCol.style.color = p ? '#1e7e34' : '#b00020';
    }
    function refreshXferSaved() {
        const st = loadXfer();
        const names = Object.keys(st.subjects);
        xSaved.textContent = names.length === 0 ? 'Chưa lấy môn nào.' :
            'Đã lấy: ' + names.map(n => (XFER_SHORT[n] || n) + ' [' + ['GK', 'CK'].filter(t => st.subjects[n][t]).map(t => (t === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ' ' + st.subjects[n][t].rows.length + ' em').join(', ') + ']').join('; ');
    }
    // Danh sách mức đạt môn học đã lấy (ghi rõ giữa kỳ / cuối kỳ); mặc định tick theo gợi ý nếu môn đó chỉ có một kỳ
    function refreshXferSrcs() {
        const st = loadXfer();
        const keepTicked = Array.from(xSrcs.querySelectorAll('input:checked')).map(i => i.value);
        const suggest = COMP_SOURCES[xComp.value] || [];
        clearNodeX(xSrcs);
        const entries = [];
        Object.keys(st.subjects).forEach(n => ['GK', 'CK'].forEach(t => { if (st.subjects[n][t]) entries.push({ n: n, t: t, cnt: st.subjects[n][t].rows.length }); }));
        if (entries.length === 0) { xSrcs.textContent = 'Chưa lấy môn nào. Làm Bước 1 trước.'; xSrcs.style.color = '#888'; return; }
        xSrcs.style.color = '#222';
        entries.forEach(e => {
            const val = e.n + '|' + e.t;
            const lab = document.createElement('label');
            lab.style = 'display:flex; align-items:center; gap:5px; cursor:pointer; margin:1px 0;';
            const cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = val;
            cb.dataset.name = e.n; cb.dataset.term = e.t;
            const oneTerm = entries.filter(x => x.n === e.n).length === 1;
            cb.checked = keepTicked.length ? keepTicked.includes(val) : (suggest.includes(e.n) && oneTerm);
            cb.addEventListener('change', syncTerm);
            lab.appendChild(cb);
            lab.appendChild(document.createTextNode((XFER_SHORT[e.n] || e.n) + ' - ' + (e.t === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ' (' + e.cnt + ' em)'));
            xSrcs.appendChild(lab);
        });
        syncTerm();
    }
    xComp.addEventListener('change', () => { xPrev.style.display = 'none'; xSrcs.textContent = ''; refreshXferSrcs(); });
    xTerm.addEventListener('change', () => { refreshXferCol(); refreshXferSrcs(); });
    document.getElementById('ai-xfer').addEventListener('toggle', () => { refreshXferCol(); refreshXferSaved(); refreshXferSrcs(); });
    refreshXferCol(); refreshXferSaved(); refreshXferSrcs();

    const xAll = document.getElementById('ai-xfer-all');
    const xKhoi = document.getElementById('ai-xfer-khoi');
    xKhoi.value = String(bus.get('lastKhoi', '345')) === '12' ? '12' : '345';
    xKhoi.onchange = () => bus.set('lastKhoi', xKhoi.value);
    // Gợi ý sẵn khối theo tên lớp khi rê chuột vào bảng; giáo viên đã tự chọn thì giữ nguyên
    let khoiChosen = false;
    xKhoi.addEventListener('change', () => { khoiChosen = true; });
    panel.addEventListener('mouseenter', () => { if (!khoiChosen) syncKhoi(); });
    const syncKhoi = () => { const k = xferDetectKhoi(); if (k) xKhoi.value = k; };
    document.getElementById('ai-xfer').addEventListener('toggle', syncKhoi);
    // Mở mục "Chép mức đạt môn học" thì tự cuộn bảng cho mục này lên trên cùng, khỏi phải kéo tay
    document.getElementById('ai-xfer').addEventListener('toggle', e => {
        const d = e.target;
        if (!d.open) return;
        setTimeout(() => { panel.scrollTop += d.getBoundingClientRect().top - panel.getBoundingClientRect().top - 40; }, 0);
    });
    // Bấm dòng "Chép mức đạt" (đang đóng) là chạy luôn; bấm Hủy thì dùng từng bước như cũ
    let xRunning = false;
    const xBox = document.getElementById('ai-xfer');
    const xStart = async () => {
            if (xRunning) return;
            const radio = document.querySelector('input[name="ai-mode"]:checked');
            if (!radio) return alert('Hãy chọn Giữa kỳ hoặc Cuối kỳ trước, rồi đóng và bấm lại dòng này.');
            const ky = radio.value === 'GK' ? 'GIỮA KỲ' : 'CUỐI KỲ';
            const khoi = xKhoi.value;
            if (!confirm('Tự chép mức đạt môn học sang Năng lực đặc thù:\n• ' + ky + ', khối ' + (khoi === '12' ? '1, 2' : '3, 4, 5') + ', học kỳ đang chọn trên SMAS\n• Ghi đè mức đang có ở các cột này rồi bấm LƯU\n\nNếu trang còn dữ liệu chưa Lưu, hãy bấm Hủy.\nTrong lúc chạy, thầy/cô không bấm vào trang.')) return;
            xRunning = true; xAll.disabled = true;
            collapsePanel();
            try {
                xferBusy(true);
                const res = await xferAutoRun(radio.value, khoi);
                if (res.saved) await sleep(1500);   // chờ SMAS lưu xong rồi mới mở khóa
                xferBusy(false);
                curPick = null; refreshXferCol(); refreshXferSaved(); refreshXferSrcs();
                setStatus(res.msg);
                const miniBox = document.getElementById('ai-mini');
                if (miniBox) miniBox.style.display = 'none';
                xferResult(res.saved, res.msg);
            } catch (e) {
                xferBusy(false);
                console.error(e);
                xferResult(false, 'Lỗi khi tự chép: ' + e.message + '. Thầy/cô kiểm tra lại bảng.');
            } finally { xferBusy(false); xRunning = false; xAll.disabled = false; }
    };
    xBox.querySelector('summary').addEventListener('click', e => {
        e.preventDefault();
        if (!xRunning) setTimeout(xStart, 50);
    });
    xAll.onclick = xStart;
    document.getElementById('ai-xfer-clear').onclick = () => {
        saveXfer({ subjects: {} });
        refreshXferSaved(); refreshXferSrcs();
        xPrev.style.display = 'none';
        setStatus('🗑 Đã xóa mức đạt đã lấy.');
    };
    document.getElementById('ai-xfer-pick').onclick = async () => {
        panel.style.display = 'none';          // thu bảng vào logo để không che cột cần bấm
        mini.style.display = 'none';
        const p = await xferPickColumn();
        panel.style.display = 'block';         // chọn xong (hoặc hủy) thì hiện lại bảng
        mini.style.display = 'none';
        if (!p) return;
        const hasInput = xferRows().some(o => o.cells[p.index] && o.cells[p.index].querySelector('input'));
        if (!hasInput) { setStatus('Sẵn sàng!'); return alert('Ô vừa bấm không thuộc cột có ô nhập mức đạt. Thầy/cô bấm chọn lại, bấm vào một ô mức đạt của năng lực cần ghi.'); }
        // Tự nhận năng lực theo cột rồi tick môn tương ứng (ô chọn năng lực luôn ẩn)
        xComp.value = xferDetectComp(p.text);
        xPrev.style.display = 'none';
        xSrcs.textContent = '';
        refreshXferSrcs();
        curPick = p;
        refreshXferCol();
        xferHighlight(p.index, true);
        setTimeout(() => xferHighlight(p.index, false), 4000);
        setStatus('Sẵn sàng!');
    };
    document.getElementById('ai-xfer-dump').onclick = async () => {
        const txt = xferDump();
        const box = document.getElementById('ai-xfer-dump-box');
        box.value = txt; box.style.display = 'block'; box.select();
        const ok = await copyText(txt);
        setStatus(ok ? '📋 Đã sao chép cấu trúc bảng. Dán gửi cho tác giả.' : '📋 Hãy Ctrl+C nội dung trong ô rồi gửi cho tác giả.');
    };

    // Ghi luôn: ghi 1 lượt tất cả năng lực đặc thù của kỳ tương ứng với cột đã chọn
    document.getElementById('ai-xfer-write').onclick = async () => {
        const btn = document.getElementById('ai-xfer-write');
        const show = (m, color) => { clearNodeX(xPrev); xPrev.style.display = 'block'; const e = document.createElement('div'); e.style.color = color; e.textContent = m; xPrev.appendChild(e); };
        const pick = loadPick();
        if (!pick) return show('⚠️ Chưa chọn cột. Bấm "🎯 Chọn cột đích" rồi bấm vào 1 ô năng lực của kỳ cần ghi.', '#b00020');
        const all = xferPlanAll(pick.index, xKhoi.value, document.getElementById('ai-xfer-overwrite').checked);
        if (all.error) return show('⚠️ ' + all.error, '#b00020');
        btn.disabled = true;
        try {
            const r = await xferExecuteAll(all);
            curPick = null; refreshXferCol(); refreshXferSaved(); refreshXferSrcs();
            const msg = '✅ Đã ghi ' + r.written + ' ô ' + (all.term === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ' cho ' + r.done.length + ' năng lực: ' + r.done.join(', ') + '.' +
                (all.skipped.length ? ' ⚠️ Chưa ghi (thiếu mức đạt môn): ' + all.skipped.join(', ') + '.' : '') +
                (r.nomatch.size ? ' ⚠️ Không khớp tên ' + r.nomatch.size + ' em, cần nhập tay.' : '') +
                (r.failed ? ' ⚠️ Lỗi ' + r.failed + ' ô.' : '') + ' Thầy/cô kiểm tra rồi bấm Lưu trên SMAS.';
            show(msg, all.skipped.length || r.failed || r.nomatch.size ? '#b35c00' : '#1e7e34');
            autoCollapse(msg);
        } finally { btn.disabled = false; }
    };
    document.getElementById('ai-xfer-preview-btn').onclick = () => {
        clearNodeX(xPrev);
        xPrev.style.display = 'block';
        const showErr = m => { const e = document.createElement('div'); e.style = 'color:#b00020;'; e.textContent = '⚠️ ' + m; xPrev.appendChild(e); };
        const pick = loadPick();
        if (!pick) { showErr('Chưa chọn cột đích. Bấm nút "🎯 Chọn cột đích" rồi bấm vào 1 ô trong đúng cột mức đạt.'); return; }
        const ticked = Array.from(xSrcs.querySelectorAll('input:checked'));
        if (ticked.length === 0) { showErr('Hãy tick ít nhất một môn ở mục "Lấy từ môn".'); return; }
        const termsTicked = Array.from(new Set(ticked.map(i => i.dataset.term)));
        if (termsTicked.length > 1) { showErr('Thầy/cô đang tick cả mức đạt giữa kỳ và cuối kỳ. Chỉ tick các môn cùng một kỳ.'); return; }
        xTerm.value = termsTicked[0];
        const sources = ticked.map(i => i.dataset.name);
        const plan = xferPlan(pick.index, xTerm.value, sources, 'min', document.getElementById('ai-xfer-overwrite').checked);
        if (plan.error) { showErr(plan.error); return; }
        plan.term = xTerm.value;
        xferHighlight(pick.index, true);
        setTimeout(() => xferHighlight(pick.index, false), 10000);

        const cnt = a => plan.items.filter(i => i.action === a).length;
        const head = document.createElement('div');
        head.style = 'margin-bottom:3px; color:#1e7e34; font-weight:bold;';
        head.textContent = 'Ghi vào cột thứ ' + (pick.index + 1) + (pick.text ? ' (' + pick.text + ')' : '') + ' [viền xanh trên bảng]';
        xPrev.appendChild(head);
        const cw = xferColumnWarning(pick.text, xComp.value, xTerm.value);
        if (cw) { const w = document.createElement('div'); w.style = 'color:#b00020; margin-bottom:3px;'; w.textContent = '⚠️ ' + cw + ' Nếu sai, bấm "Chọn cột đích" để chọn lại.'; xPrev.appendChild(w); }
        const sum = document.createElement('div');
        sum.style = 'margin-bottom:4px; color:#222;';
        sum.textContent = (xComp.value ? 'Năng lực ' + xComp.value : 'Cột đã chọn') + ' (' + (xTerm.value === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ') ← ' + plan.sources.join(' + ') + '. Sẽ ghi: ' + cnt('write') + ' em | giữ nguyên (đã có mức): ' + cnt('keep') + ' | trùng sẵn: ' + cnt('same') + ' | không khớp tên: ' + cnt('nomatch') + (cnt('noinput') ? ' | không có ô nhập: ' + cnt('noinput') : '');
        xPrev.appendChild(sum);

        const box = document.createElement('div');
        box.style = 'max-height:130px; overflow-y:auto; border:1px solid #eee; background:white;';
        const label = { write: '✍️ ghi', keep: '⏸ giữ', same: '＝ sẵn', nomatch: '❓ không khớp', noinput: '⛔ không ô' };
        plan.items.forEach(it => {
            const line = document.createElement('div');
            line.style = 'padding:2px 4px; border-bottom:1px solid #f0f0f0;' + (it.action === 'nomatch' || it.action === 'noinput' ? ' color:#b00020;' : '');
            const srcTxt = Object.keys(it.src).map(n => (XFER_SHORT[n] || n) + ' ' + it.src[n]).join(', ');
            line.textContent = it.stt + '. ' + it.name + ': ' + (srcTxt ? srcTxt + ' → ' + it.newVal : '—') + (it.existing ? ' (đang là ' + it.existing + ')' : '') + '  ' + (label[it.action] || '');
            box.appendChild(line);
        });
        xPrev.appendChild(box);

        if (cnt('write') > 0) {
            const go = document.createElement('button');
            go.type = 'button';
            go.className = 'ai-xfer-go';
            go.textContent = '✅ Ghi ' + cnt('write') + ' em vào cột đã chọn';
            go.style = 'width:100%; margin-top:5px; padding:6px; font-size:12px; font-weight:bold; background:#28a745; color:white; border:none; border-radius:4px; cursor:pointer;';
            go.onclick = async () => {
                go.disabled = true;
                const r = await xferExecute(plan);
                curPick = null; refreshXferCol();
                // Ghi xong không lỗi: tự xóa mức đạt đã lấy của các môn vừa dùng (đúng kỳ vừa ghi) để khỏi nhầm môn khi chép năng lực tiếp theo
                if (!r.failed) {
                    const stDone = loadXfer();
                    (plan.sources || []).forEach(n => {
                        if (stDone.subjects[n]) {
                            delete stDone.subjects[n][plan.term];
                            if (!stDone.subjects[n].GK && !stDone.subjects[n].CK) delete stDone.subjects[n];
                        }
                    });
                    saveXfer(stDone);
                    refreshXferSaved(); refreshXferSrcs();
                }
                xferHighlight(pick.index, false);
                autoCollapse('✅ Đã ghi ' + r.written + ' em vào ' + compLabel() + ' (' + (xTerm.value === 'GK' ? 'giữa kỳ' : 'cuối kỳ') + ')' + (r.failed ? ', lỗi ' + r.failed + ' ô' : '') + '. ' + (cnt('nomatch') ? 'Không khớp tên ' + cnt('nomatch') + ' em, cần nhập tay. ' : '') + (r.failed ? 'Còn lỗi nên chưa xóa mức đạt đã lấy. ' : 'Đã xóa mức đạt đã lấy của ' + (plan.sources || []).join(', ') + '. ') + 'Thầy/cô kiểm tra rồi bấm Lưu trên SMAS.');
                xPrev.style.display = 'none';
            };
            xPrev.appendChild(go);
        }
    };

    const hideBox = document.getElementById('ai-hide-gemini');
    hideBox.checked = bus.get('hideGemini', '1') !== '0';
    hideBox.onchange = () => bus.set('hideGemini', hideBox.checked ? '1' : '0');

    // --- Ghi thủ công (dán kết quả từ Gemini) ---
    document.getElementById('btn-write-manual').onclick = async () => {
        const txt = document.getElementById('ai-paste-result').value;
        if (!txt.trim()) return alert("Hãy dán (Ctrl+V) nội dung nhận xét của Gemini vào ô trước!");
        if (currentRun) currentRun.done = true;
        bus.set('expectedCount', 0);
        await distributeComments(txt);
        finishRun(bus.get('runId', ''));
    };

    // --- Nút BẮT ĐẦU GHI ---
    document.getElementById('btn-run-auto').onclick = async () => {
        if (!HAS_GM) return alert('Cần cài Tampermonkey (hoặc Violentmonkey) để chạy script này.');
        const category = document.getElementById('ai-category').value;
        const mode = document.querySelector('input[name="ai-mode"]:checked').value;
        const note = document.getElementById('ai-user-prompt').value;

        const dataForAI = collectData(category, mode);
        if (dataForAI.length === 0) return alert("Không thấy mức đạt hiển thị!");

        const prompt = buildPrompt(category, dataForAI, note);
        const auto = document.getElementById('ai-auto-send').checked;
        const promptBox = document.getElementById('ai-prompt-box');
        promptBox.style.display = 'none';

        const runId = String(Date.now());
        currentRun = { id: runId, done: false };

        // Luôn sao chép sẵn vào clipboard để nếu Gemini không tự gửi được thì chỉ cần Ctrl+V
        const copied = await copyText(prompt);

        bus.set('finalResult', '');
        bus.set('sendStatus', '');
        bus.set('runId', runId);
        bus.set('expectedCount', dataForAI.length);
        bus.set('pendingPrompt', auto ? prompt : '');
        bus.set('cleanup', '');
        bus.set('cleanupDone', '');
        cleanupPending = null;

        // Ẩn Gemini: mở ở tab nền, màn hình vẫn ở trang SMAS. Khi phải dán tay thì mở cửa sổ như cũ.
        const hidden = auto && document.getElementById('ai-hide-gemini').checked && typeof GM_openInTab === 'function';
        if (hidden) {
            geminiWin = GM_openInTab("https://gemini.google.com/app#ai-smas", { active: false, insert: true, setParent: true });
            const run = currentRun;
            setTimeout(() => {
                if (currentRun === run && !run.done) setStatus('⏳ Chờ hơi lâu: bấm sang tab Gemini xem (đã đăng nhập chưa) rồi quay lại.');
            }, 60000);
        } else {
            geminiWin = window.open("https://gemini.google.com/app", "GeminiWindow", "width=255,height=490,left=0,top=158");
        }

        if (auto) {
            const run = currentRun;
            collapsePanel();   // thu bảng vào logo như lúc chép mức đạt
            xferBusy(true, {
                sub: 'đang hỗ trợ Thầy/Cô viết nhận xét',
                badge: 'Nhận xét: ' + category.replace(/\s*\(.*\)/, ''),
                cancel: () => { run.done = true; bus.set('pendingPrompt', ''); bus.set('expectedCount', 0); xferBusy(false); setStatus('Đã hủy viết nhận xét.'); }
            });
            // Quá 5 phút chưa xong thì tự mở khóa trang (kết quả về muộn vẫn được ghi)
            setTimeout(() => { if (currentRun === run && !run.done) xferBusy(false); }, 300000);
            setStatus('⏳ Đang gửi sang Gemini...');
        } else if (copied) {
            setStatus('📋 Đã sao chép! Qua Gemini bấm Ctrl+V rồi Enter.');
        } else {
            promptBox.value = prompt;
            promptBox.style.display = 'block';
            document.getElementById('ai-more').open = true;
            promptBox.select();
            setStatus('⚠️ Không tự sao chép được. Ctrl+A, Ctrl+C trong ô rồi dán vào Gemini.');
        }
    };
}

/* ============================== KHỞI ĐỘNG ============================== */
let currentRun = null;
let geminiWin = null;
let cleanupPending = null;

function collapsePanel() {
    const p = document.getElementById('ai-smas-panel');
    if (p) p.style.display = 'none';
}

// Xong một thao tác: thu bảng vào logo (nếu đang bật tùy chọn), kết quả hiện ở khung nhỏ dưới logo
function autoCollapse(msg) {
    const c = document.getElementById('ai-auto-collapse');
    if (!c || c.checked) collapsePanel();
    setStatus(msg);
}

// Giữ tiện ích nằm trên cùng: nếu logo bị thành phần khác của SMAS che thì đưa tiện ích ra sau cùng
function keepOnTop() {
    const c = document.getElementById('ai-smas-container');
    const logo = c && c.querySelector('button');
    if (!logo || !document.elementFromPoint || document.getElementById('ai-xfer-busy')) return;
    const r = logo.getBoundingClientRect();
    if (!r.width) return;
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (top && !c.contains(top)) document.body.appendChild(c);
}

// Hoàn tất: đóng/xóa Gemini (nếu bật) rồi thu gọn bảng
function finishRun(runId) {
    const val = id => { const e = document.getElementById(id); return !!(e && e.checked); };
    const opt = { close: val('ai-auto-close'), del: val('ai-auto-delete'), collapse: val('ai-auto-collapse') };
    const done = (msg) => {
        cleanupPending = null;
        setStatus(msg);
        if (opt.collapse) setTimeout(() => { collapsePanel(); setStatus(msg); }, 2000);
    };

    if (!(opt.close || opt.del)) return done("🎉 HOÀN THÀNH!");

    // Không dựa vào "geminiWin.closed" vì Google có thể tách cửa sổ Gemini khỏi trang SMAS
    setStatus("🎉 Đã ghi xong. 🧹 Đang dọn cửa sổ Gemini...");
    cleanupPending = { runId: runId, opt: opt, done: done, timer: setTimeout(() => {
        try { if (opt.close && geminiWin && !geminiWin.closed) geminiWin.close(); } catch (e) {}
        if (cleanupPending) cleanupPending.done("🎉 HOÀN THÀNH! (Gemini không phản hồi lệnh dọn dẹp, thầy/cô đóng cửa sổ Gemini bằng tay giúp).");
    }, 40000) };
    bus.set('cleanupDone', '');
    bus.set('cleanup', JSON.stringify({ runId: runId, del: opt.del, close: opt.close, t: Date.now() }));
}

function handleCleanupDone(v) {
    if (!v || !cleanupPending) return;
    const parts = String(v).split(':');
    if (parts[0] !== cleanupPending.runId) return;
    clearTimeout(cleanupPending.timer);
    const opt = cleanupPending.opt;
    const reasons = {
        noconv: 'chưa có cuộc trò chuyện',
        nobtn: 'không thấy nút ⋯ của cuộc trò chuyện',
        nomenu: 'không thấy mục Xóa',
        noconfirm: 'không thấy nút xác nhận',
        still: 'đã bấm xóa nhưng cuộc trò chuyện vẫn còn',
        error: 'lỗi khi chạy'
    };
    let msg;
    if (parts[1] === 'del') msg = "🎉 HOÀN THÀNH! Đã xóa cuộc trò chuyện" + (opt.close ? " và đóng Gemini." : ".");
    else if (parts[1] === 'nodel') msg = "🎉 HOÀN THÀNH! " + (opt.close ? "Đã đóng Gemini nhưng " : "") + "chưa xóa được cuộc trò chuyện (" + (reasons[parts[2]] || parts[2]) + ").";
    else msg = "🎉 HOÀN THÀNH! Đã đóng Gemini.";
    cleanupPending.done(msg);
    // Dự phòng đóng từ phía SMAS (nếu cửa sổ vẫn còn liên kết)
    setTimeout(() => { try { if (opt.close && geminiWin && !geminiWin.closed) geminiWin.close(); } catch (e) {} }, 3000);
}

function handleFinal(raw) {
    if (!raw || !currentRun || currentRun.done) return;
    let obj = null;
    try { obj = JSON.parse(raw); } catch (e) { return; }
    if (!obj || obj.runId !== currentRun.id) return;
    currentRun.done = true;
    bus.set('expectedCount', 0);
    distributeComments(obj.text).then(n => {
        xferBusy(false);
        finishRun(obj.runId);
        xferResult(n > 0, n > 0 ? 'Đã viết nhận xét cho ' + n + ' em. Thầy/cô kiểm tra rồi bấm Lưu trên SMAS.' : 'Chưa ghi được nhận xét nào, thầy/cô kiểm tra lại bảng.');
    }).catch(e => {
        console.error(e);
        xferBusy(false);
        xferResult(false, 'Lỗi khi ghi nhận xét: ' + e.message);
    });
}
function handleSendStatus(v) {
    if (!v || !currentRun) return;
    const parts = String(v).split(':');
    if (parts[1] !== currentRun.id) return;
    if (parts[0] === 'ok') setStatus('⏳ Đã gửi, đang chờ Gemini trả lời...');
    else if (parts[0] === 'fail') xferBusy(false), setStatus('⚠️ Không tự gửi được. Nội dung đã sao chép sẵn: qua Gemini bấm Ctrl+V rồi Enter.');
}

if (IS_GEMINI) {
    runGeminiSide();
} else {
    if (window.__aiSmasLoaded) {
        const p = document.getElementById('ai-smas-panel');
        if (p) p.style.display = (p.style.display === 'none') ? 'block' : 'none';
    } else {
        window.__aiSmasLoaded = true;
        bus.on('finalResult', handleFinal);
        bus.on('sendStatus', handleSendStatus);
        bus.on('cleanupDone', handleCleanupDone);
        // Dự phòng: tự đọc định kỳ phòng khi sự kiện chuyển dữ liệu bị lỡ
        setInterval(() => {
            if (currentRun && !currentRun.done) {
                handleFinal(bus.get('finalResult', ''));
                handleSendStatus(bus.get('sendStatus', ''));
            }
            if (cleanupPending) handleCleanupDone(bus.get('cleanupDone', ''));
        }, 1500);
        console.log('[AI SMAS] đã nạp trên', location.hostname);
        try { createAIPanel(); } catch (e) { showFatal(e); }
        // Bấm chuột ra ngoài trang SMAS thì bảng thu vào logo (bỏ qua thao tác do script tự bấm)
        document.addEventListener('mousedown', e => {
            if (!e.isTrusted || e.target === document.documentElement) return;   // documentElement: thanh cuộn trang
            const c = document.getElementById('ai-smas-container');
            const p = document.getElementById('ai-smas-panel');
            if (c && p && p.style.display !== 'none' && !c.contains(e.target)) collapsePanel();
        }, true);
        checkForUpdate();
        setInterval(checkForUpdate, 10 * 60 * 1000);
        try { aiStatStart(); } catch (e) {}
        setInterval(() => {
            try {
                createAIPanel();
                keepOnTop();
                const known = String(bus.get('latestVersion', ''));     // trang dựng lại tiện ích thì khóa lại
                if (known && cmpVersion(known, currentVersion()) > 0) showUpdateBanner(known, 0);
            } catch (e) { showFatal(e); }
        }, 3000);
    }
}

})();
