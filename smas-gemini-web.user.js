// ==UserScript==
// @name         AI SMAS Tự Động - VTSMAS (dùng Gemini web)
// @namespace    smas-ai-tran-trong-kim
// @version      3.5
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
// ==/UserScript==

(function () {
'use strict';
/* ==========================================================
   DANH MỤC BÀI HỌC - SÁCH "KẾT NỐI TRI THỨC VỚI CUỘC SỐNG"
   Tin học 3,4,5 và Công nghệ 3,4,5.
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
    }
};

// ===== Các môn học theo từng lớp - bộ sách "Kết nối tri thức với cuộc sống" =====
const SUBJECT_KNTT = "Môn học theo sách KNTT (Lớp 1-5)";
const SUBJECTS_BY_GRADE = {
    "1": ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm"],
    "2": ["Tiếng Việt", "Toán", "Tự nhiên và Xã hội", "Đạo đức", "Giáo dục thể chất", "Âm nhạc", "Mĩ thuật", "Hoạt động trải nghiệm"],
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
function getLessonGroups(subject, grade) {
    return (CURRICULUM[subject] && CURRICULUM[subject].lessons && CURRICULUM[subject].lessons[grade]) || [];
}

// Logo (nhúng sẵn trong script, không cần file ngoài)
const LOGO_DATA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AABDu0lEQVR42qW9d9xkR3Xm/z1V997Ob5wcNEk5IUCIjCQwYLDBYCOBMWADNovtxewabBbWBmS8zgGvvTiAA0uWwAYT1xgQyOQggjLSaIJGk+fN/Xb3vVXn90fVvX17hL3en+fzeaUJ/fbbt+rUCc/znFPC/8uvN6nhEoTrxQHMv+wdvcGVVz2aRu9q2r1HDRvJhU51kxXbFJsKRkBAUVRBFFQ1vJcRUEAVEUAg/IWE14oAoOoRBTCAQcVD+R4oGA3fBoAFBCH8TMHHlyqoDf8XH/5dTfmBQE38nvgSKd9dMRhQ8H7oxeUL6ah/jx8Mvmrc6mezo4duWbrhuYvxgxreDNwg/v9lSeXf/cob1ZYL33nrP1/uNp//Ut+ZfbYzjb000/ghQZ1HvCuXJz5JWFiJm4ESFwFENbxOap9GdPzx4veiBlSger7wJiISNlUViAup5SY4RMLvvY9vLg5B0PjasOcaDUMqIyg3kvh+iGCMhUQgATN0pPngoOuvfqJ5fP/fLb/mcV+rrZOvP/5/bANUw2tEtPfWm88rNux5Y9Gce4Gb7yY+Vxg6Befx8VNK+fQGiZ+hMlijiGiwvmD+tYVmbHr4sz6ixg0oP7GP1iuImvFuRvNVH3dT/EMfVaOJi0B1uuKJqG0QGjdd6p8nmowaFcSQJmIzkOU17Prpf+geeeAtp17/+FsRgTe+0XDDDf4/tgFvUlMeqebbvvsat233G/1Mb4plh2NUiKpBE6PGIyooAhRhHdWgpYmVJi5S+4E6djlodEXBZQngVYOlxu+VaJWlS5HoesabKeP31PB7wdeMWiqbVhQVQXy5+uWGlcYg448YjblyZYBgwlZ4USO5c0lqbTsTu7o2lJMn/mD4yr03ADk33mi5/nr3/28DysX/+d+ebTz6ur8ttuz7MR14vA4LMVjxVhQXFl1qbkI0WIzayq9LfI1GXy7iai4luiV89XHGbsVU1i4qICZucnh9tb8a3VHl57VaNJl41OgGdeLsgQqKDwZQ/r7uJ7Xcw/C5RGx0WQqaYr3Hi3dqE5s0LenJg7dMfe8LP338D19yf911/6Bf9t9c/Jf97rbG41/4Kbdt97VuLS9wuQjWBocaF7lmnwapHkKqv6+5GqlZvzPRjZdey8R1E8SHxZV4CgRbGXc4ZzGOlJE9BJfqp5WLKpKEwF16x9IpVhvjQX3c9MrDVCcvnOrSaKTyxuMDLCAuxBoVI75QnzvnZzfs0altPz5zzqM+13/tpUe57kbLHTfpv+8EvOlNht/4Dc+r3rM5ecQ1/6ybt17qVge5CCmYyrrCUvjx0ZYfHD6E+hNXy4P6+G9y1jcqgKvFBwNS8//iq0xq4jujCyxjuaqGxKl0WdG9eS03r+ayMDHe+3E2UC5w6cZknLVVPzlumkQ78OOoXUirlTQWTh63d9/6Q2u//fTb6u78Xz8BqsI118iOT93eHDzjlR/Xrdse6dcGBSKpING1+ipFFJUJow5f0bWoxLUdpzeqY7dR+XcdP99kfDDxuMdTRRUtJxImVa1Oj1TJqlTfpxLPTLVBghFTvcZED6pex8/gaxZej2Gq8d+0tIUYxON5VwNeETCynjs3PdMzrd4zGhtn35//0RPXAMPnPz9xEpKJDbgJw/XiTv3p7X/id2x7XLE6yg2kpfWVKaPWAia1OCsxoFY+HI9gxik7Fo8GAzfQScJnWXOCujILCafKKAg2BEzvymyxlqKCSMjTlQSPhwIoFNyI8If4flZJYhZVOKrADgI2BZtAIuH9JD6j1yr7EhzeR1ekMWU1Wsu2xtlzFZeMWFntF6ONm/Zkl/743yHyTG5UgRuknqLK2Xl+67f+5dn5+Y/6SIEUOJdUr44/R6Ue2WTsJ+OmaOVuQpZhjMNjUe9BhaYIe+wa2/tn6BzdTzEaMZjbymJvA6eyGU6ZJmtVZhL8tCgYFdQIYkLtlWsCroDhAPyAXuLZ3oULZiyXTMHOlmVDK6WXOHqpJUksziuDUc5q7lgtDA+s5hxYg3sWPbctGY71BSSBtAcNIZEC9cHgvDGId2gZ90TqtjDhQ1XDOsVYVdhGK2nc89VXrf3aY/7s7KAsNQfK5he/q714zdNuHW3cfK72hyoSykAdO9OHRg6tV1VU5yCkkuO3n7WeXe40O07sJ9l/L8cPH2R5ZQ0KTydN6cy26WzYjNm6i+WZLRybmudENseqaTJShTJlHAJuQGLXuWQq54lbUp60Ubh4rsPObspUxkQxFbysqQcYJo4uDhAGFNx9esQtRws+cnCdLxwTRq4DzSbWpogbURidKNAmixzqJXQwVAXx3pM1SVfPLNmvfOTS9b9++VHe/GYpawSZsP4/uO0X8/Mv+TO3ljswFoqQJRhTZQ/joDkZCFUZH18XfnjTwh6zwq61ozQO7Wfh+/ewePIUg9xgjUGsLWMWhStI8gKMkjUbTHenyLZuhq07WJ3ZzpneJpZtk4dtcvz4OZbHb0zZ3TV00qS20OOlWcrXOX6mz4OLOUdWBjy4opxc6tP3wmDocU6xWUqaKBubKXs3tDlvU8Ke2SbddsbRofKx/QP+9x19vrvYhkaTJBUKb2owiTvLFnVcd9TDmWhh2+0kOXDbHw9/9bJfrp+CcXXzjGdk6bP/6tvF5p0X6HCgiDFoPClqajmwj0ZtEPUxjVScL0EUYUPq2Z2fYcuD9yIH7uHM4Qc40x/gxJAkBisedfH9YhUQrCa4qlHhUDfCuoIUpdlp0ZidZWr7Bp511R6uvnwvu8/ZTLc3VbmpE/117j68wNfuX+FLh/vcfXTIoTPrrBQWJAPTAJMEuxKJmZWCd8GneQdmRJp4ts0lPH53j2ee32HfbMpnT3vecbdw/8o0tDKEYuyX0eBeYZytobVsSUBVJUtJF04sZLd88MLVm159MqSIolLuRvu/f+6Hh5c+7pM+T7wwMl5kHPC0LN1r1aoSMgzngJRmOuAcXWXf0nEaR+9m6cD9nDx2kiIHmzUQYzB+BMDINchVSG2O9Q7U4/HBcfkyIwkP5VVxrsC7HO9ycp/SaFp2bZvn8kv2ceUVe1l0Ge+9W/nqScAJ2AxaHWimSCPFJBaxJgCAYn6AlYbA6r1HiwIGBQxzcEO6Pc+T9rS54hzLd1aEzx9rsybTMfYVVbY2kdJWyaWON0PV2WbLtvZ/6+dW33jlO3jT5xJuuLaoNiD7vTv/sjjvwp/zK0MnShI3KKx7LHYEMKoUGFCHGNiYOPYNT7Dh+L3k99/H4gMPsrI2oMgsmbHjh8NhTEZ/dUCnsUK36VlaapOnbVLA+wIvIF4RD15deTZQ7xEjqHrUe5z3DEcjnCuwYsh6Pea376a3Yxd3dndzprMTTcDbBlgBUy6+jKtk78fIqZYB1YP3GA+iDrxSjID1NUiVh2/LcU3l7rV5RrTi6R0vtuJC0YiJWdQYtzLeOe1NmeyBAx8f/sqeZ6FqEPEJzzcOrk58t/N4Roh4TIBGXFWPlAWIdxYvQitR9ukaOxbuJz18LyuH7+fQmQXywqJpQtpoIOIp1GM0YDLWNllcGPLcJ6zxquceZKZ5iHse3MavvO0cTq9tRMRUPlXVV4VUlYJ7j/dxgQRajQbOWwTF+pz+kTs5/Y1/Jn/4c+Cpl+GLISQ2uBcRVMp0ONYiVmL6LKGir3J+DaiugmhBkni0NYNqwa2nFMnAZgaMwxsbqvEqtJuYhrsatGJALarWMFRRkUfzmJfPIXIGVBJUafynV+5wtrfXDxVTeFFbWlx8Dx9y8o3JGnsHp5k5sh8O3MHC0eOsDkaoTbA2xSQSLXiEISWxgnPC2lqO80e44rxlXv20FfbOL0ORMRocxC0LI7OdhgzAa6hU8aEqdeEU+rghGmtHVziM5jS7bZqtFqsLR3lwYRW/4wrkgkfi8wKsBCjJmJpPDn46cAwmuovox8VHLEsQG0+EFwozPg2m6VFMDMSAd2jNNWsNOpdasqK+ABUxg6HSmtvYvfr6S1e/8tdf4MabTAKQtOb2uka3RVGoRhZFvVbHc96tcdn6QdoH72R5/90cWVmjwGCShKTRAu/xZeFiPC5pkA88q4vrdHtDfvypBdc90bORE7z/f9/P0lqHqRQ+cVubB5rn0pke4YpYXaqPVi/RL4fPoGUswNHotug1OvRXTnPo6AHWe+fAo56D7r2UUa+HjnKkkSBqKs6hAuekfO9aTVdW9GWhaeLrjID3ESwVEBsRdxAX85QSoqihYhKooDEypWWu43zR7llN5i8AvsDtGyUBcFNbdqpNwA29iFpVAR83IU2x3/oSJ279II0NW7GmRZq1EV/gvYtIebAiKwn9dWWwvsrenas888cSnvXINYrTx3j/uw7zj1+b57B/IkmricmF5vQcU1mKzwcBGhYFI6j3VUpngLwocD6n02nRavdYWzrKgUMH6bc2Y857Fn7zRYwaLegPkSTFJCkeW9EBJaBWxpMyoVCdRErLkxISxBIzKnGJ6Ou9xmJTIk2gtZTcT8DrWgF+Jv5rZB2avZ3hza4JUESx7jd5BfGqKhqZuoiXD0asTm1lVTbSPHCImXbGzMwGut0eI6+sD0ZI7lBjWFpf5dJz13n5M+HR+wYcuXM/f/hbp/jEbZtYa17N7OaNbG0oxucYEbzzjHQQYAJxeFWKWMQZgSJ3eM1ptVpM9zay1l/g4L3fYzWdQ879YXR2L4O0DVjEAo0M0gaIDZ/deMSVZZmvWaNW1XsNkx5DzxLg6EkOgCrbqSp+rxMc2kRxFxddYnBWKcJJK0D66/MTWJBj1BEluJEyU9C42+sDBt1NpD/0MtYfPMjqge/wwNF76LqDbJiZY25qjny6w3BwhhtemvHM85b4p499lZ/6Xc93zuwhm7uKqX0Zswa8DlAPhSrix26gkAIT/YOogs8pCken06HbmWfQX+bgvd9j4fQJ7CXPhE2XMjJd1KZIM4NOF7ptaDYgy/A2AoKuRtRUCUUE5OKCKjVfVNVR4w2q8FwdV9FaAnMq40ytDhGqr4Kw1rkIVYKhFz0ALkETAJ3e0AhlszLBFroIMLmC0Yqi6Ubsrsdit1zBysIBVk7cybEHDmIH8PIXGq67cIkf+7nv87WTF9Gc2cn87i5NyQGHK8mVCkEdc7sGMCIURYE6R6fXpjs9zWBlkQPf/x5njh9ktL6IoUGatsjTaUhS6Pag1UJbDWg0kGYKqX0os4XUcvUy8ykXTydp6LNJHGHCVVWxonqd1NxcmdqaitQJCHdEhr0KHnyr25o4AbY1lflyl33JtZY/0+KSJrRy8Bm+yHHGY2b2YafOIc+XWL73Ls7d+C987kNf54sHLuLyJ11Gy1pG6lldcwwHBZBjJa2qxcBAxYXPCwqvdLotpjtN8mGfg3d9m1OH7yNfPw3GY2wbdQ5dPESy74kUaQfT7aCtFEmSkHLaJFboWukixlXjJD2qZ0O5+gOwHUqKVM86BWXA9hN8htTAuCqAyaRLQsEm7czXN8Cgqdcx9xCOYMyXjUDaQFogJkOTBAYZDPoU61Ak07DtXM7d/j3u+55hePow3/3Ch+lMb2Hjpi3Mb9lGNr+BQX/IylKfYZ5jUCQR1EGRF3R7HbrTPYZrS+y/61ZOHjtE3l/G4CNUnCK2BWaIW9xP0kzJOx1oNCHLglLBBLR0bLFKCaUIJZtVkiquVg2HVDekizqBK2qlvBgvvtaVGlInaLRSfFQEj9caBeqjHSiIsRMnQNRbatzoBI5kDaRJ+L2xYDMkbaFZE2msweqAnVsWuGjzMp88aBBpUayvcWb5+ywcuYdGZ5q5LTvYtG03WzZtxYtheWWV1ZVlOu0uM7OzrK2c4cAd3+LEkf0Ua2fACGISSDsYm4ARvIJJOkzLGvmpuxhtegZiHM7aCFPHtM9HFlo5CzR0FWAZil6Z0AKhgYNAI+FflyrpOAiL1CrcUklRxQAqfAutbaCOlR/GC5FIGG+AOpXq2OgkdBvkNhYSg5cErIMkwWQpttUkXznN0y9aZps9wx1HUjRtYtsJLi/AjRgM+jx4310cO3Af7d40GzdvYcvOPZy7ZyeLp07x/W//C8eOHqRY74eCJ82QpIlJWxiTot7hcXQ7bXozm1lZOM36vV/B7Xw0NHpIz0YIQSo8TFC8mkn6sExDy2KgShMjaVOyYuM/1jKcMrUMDFtl+CbUeaI+QlemAiUqvkrLTRkzgGN4vDwB3kspOBOUOl1aES4mMkIoqhZrUvLcs3uP5Sce02P1+AJLeRfbzsAIadpEU493OepG+CJndfEUq2dOcvDeu+n05hgO+ozWl4NVGYukLUzawCSNsnAhbSbMzGwGEo4fOcKFu+d40288H7uzxzu+dIpPPjiHdNqIdxhJKfoefIG1w8DTYmJMq0XXSHFKeRzExZOvTPBNFfpeTzbNmG0QE2RRZJhGMVZnTEbu8eLH2orCTZ4ACh8xo6ipkdrR0fqBCNWgsQn5YMCV8ye56RWXsLt9hrv/boXvH2+yYfsussSysnSaQX+IF4NkDbx3uDxHXch0VpZPBOoxayAmwSQZJkkjf+tpZg3a09MkSZuF46dwozO88LnX8LrXvopLLtwDeH70wi5P//PD3Hw6JWk3yfsDHjF/kJ+7aj+XzZwOWV20eoOPXloriUn5fN67uCFlnl9MEv9SqwFwlcuxKKeGHX7vK5fzL6cuw2R2fNriZlSBW6PLUo+qO5sT1uoIitooRvJRvjdmeSSqBrRwzNpTvP1F57B7qsnKgf3ALA9/1MO4+RsP0JmeY37jDox3rKytsLy6guYjbGogTQPsqyPAYCTDlJmEGJqtNr3uDEnSYOH0adb7x3jMIy/kF3/2NVx79VV0WwmDfIjzQidr8IRdGZ8/NCR38MQd9/Dh6z7JnLsRVhdA8xBw1Y1VcnVRUPXs5iwCxdR1lZPYde3vvRrMbIO9Vz6daz75Bk4V2wMFOxFczmLP1E+cjqQuDRStw491pVgQRqkPu+6WV3nRo5Qrtmykv76ffPnTdJsZ7/7L3+Kfvnov77vxw3zlG/cw8sLM/Ea2bJ/H5UNWlxcZrq8zygc4bxAJoFWSNOi0e7R70yjC4skzDPpHeOSlO3nJi17C03/4ycxONTHWkLaagRf2IcW7+/5FdDDNvtn7eNePvI+5hXfSH6xihYosqnC2mrIRHYsfxlSinL3KE/UBaMi0ykzJG3S4yvbiS+y1D3JqtAVSFwHAs/U/UTLphVoOHDdAjVQ6C3WI2rGsMOLZ6kNlqXjIl3ncubOoX2TtrjexYXdO69RxTnz3j7jueX/BU5/6GG79xu187FOf5VP//FWO3H+IZneO6dl5eh0ld0OGxQiXOxrNJmnWQUYjTh07iqXgUY+8iJ/48Z/lyU+8kg1zUxiBZiMlSRPEgHeeLGly0xfv4qNfP01rbshf/vDN7PIfYNRfo2UNTmtyR0NQT3iNNUJASs1EFqljhR8RZq5bccl3l8CqhswsFeirx62vBjWGDZtepsQVHheju5gI6j1ElqJEeXMAJ8b1XfxuZwK+4jwM15lpbkFW7kfu/yiMLHpsgWLle3g3oNfKePwTL+eRV13Oy156mFtvvZ0bP/RZbvn6nbQ7U2SZpZW0yE2Oqmfh5CHm2w2ue9ZjefoPPYkrH3kZ07NtDJ5mM6WRJYFRA5zPSZMWd9x7mP/8h19g4Lfx1hfcw1O2/R2j46dIExP5hFDCjLM5P8ZsZAzEicTA6EuWslYDneWqqtcyDuIBOfD44TpogWQWtTHrKbOqWIcIBHjEn60L0no1+FAfKaUgyUcRwajAFgW05zlzegbdf5C19YzkkT+KSaLGxidkOmLnOds574K9tGZ38Olv/QFqOqytD8AtIwkM+wnbt8zz53/0Bi66YBdpKjQstBqGLGshxlBKqryCMQ2OL/b56d/8MCcOKy/7yTt49VWfYnjsXpLUBO6gbtRnSd5LOBovUQnHhGSRMtevxNbjjEZraW3Qh/pSSYyOBsGD+KCbUa3V2n4snxxrkuob4ETFBaXxOF8d85zqTRQJe9QVSN4HLXDr36DdzVk+1GXBbWDvZc9GvScxDmtSslaLPFHS1JBYg29uIZ+axzvBqKKak3WW+IPfexmPfvgFODek02mSZknMo00UxNhA1HiDGOXVv/MBvvHdgmse5/njn7qF/OTnsMaGz1fGs9LKdayIJh7y8N6+Bi/XilrG8Xpc6E4CcuO6NyYvRkPRLZFIQktRdexPCERTVXnUToAJhZhHi5AseGcihxyAJC0MuJr4qhihJIwWP83g/rfS3ZWy5aouc60TjI7dSZJmNdWzxYhgTEKr3YbGDNqYgeYU0pnG5cof/dp1/MTTriBJhemZKbIswWAwmgIJ6tNAjzpPklje8pf/yAf+8TD79o3461+6h+7gZtSVmnYJC+oV72qJh0Zpoi8TkVKzE2JDSPr0IfLWhyRC9Rqh1JH6WFX7EkfTsAklrOMjIFd5GZ3IgkK4jtI/1Ad5hvrwZpX2MaRPxjl0ZNg7fZjdg/cyHOUUdgvDwtNqDjDrxyYKnXpiITaB1hyms4V0eht53/Dq//RoXvn8pzAaOtqtFGs8RiQc77L+NI7CeZK0wfs/8UXe8uffJNvQ4zd/5jB7e39PsbgKkuBclA9GqnFMKkmw+pLvQTCRbg2bUoprpUKRyzVSHyD68isi9PFLcT7EGuvTCiWNWU5k8yLqGj+LeAlQxBiJiBtgaukn5UOUioaQR4t34c3WV3jD47/I7uz+QHOsL5AUiskSxBQToWSiorQGWl3s9AaGzvLMJ2/n93/x2eRFTmLTeFQNokmErMMZ9r4gS1p88479/MJvfArX3cP5+zw/dvk3KZZOIe0EsXlY1ESDYt6CWsVZRZOymUMrPMe7kFYbiJZbS/iMQKJgFbGKJEAav5L4M+IXicFYGK5b1oZpVYAFajUmLVrXjE6SPDUoQiqFsJR+tKZixitGFbfsuHbXV3jWli/jswxdWyWzfYZrw/DB7XTw2aIVD1qS00YEsjYDl3HhNsNf/NozsDbBuwHGpON8AFCTIyo4NSQ248Gjp3jha9/NgmzBbpjn2OlVvvvlPo/eN0U+GAsnxUaZuCq2xGWcJ7eOxtwwyhvD80jdSiLDpcaQr1nsqIk1oMWkjFZr//UIqpbVNeFvbtnHgaVpzBYPPgsnr2SGqzanMZdQ15Qm1JDzMUCltW7DUHyRZ7TM3fza5e+lsXSEdPMcaytrtKb65MOcggTb3orXsCBVp0yZNRgD3tLVBd75usewc7ZHng9IkhSvNlTZFRsn5PHD5YXnpb/+Pu45Ok1yzjZc1uHUcBcvf+fzeEz3u0gxjOW9x0S1dClfIYG1lREvf8EhnvyUA+TLGsCzKPVQJZycWJUZ8Sye7PLWv97GgtuByRK8muCexIx5BDGBkE8SHhjs5DODS8g3bMIwwtMmlYLMrLPmWuNt01qpUYpmb4+MWNUoojqx+MFAHFY9o/VlXnrxP/Novs2olzA4tUSrKwxOjTAYBsUs7akdeDy2bIZwWhHaRlJYPsZbX/dkrrr4HEbFOolNoubWT5ScohZLjrUZ//X3PsA/fWWBdN/luGwWshZGmty+ehm3H9oMxQhcHh+idNJFiGVSwNJprnHrPDk5UEvs/GQrlAnuz4jDS5u/vWcfJ4cPh3YDTDv6kNgoUsoaxUDWgl4PZjoBB0oS8NCVIbum1vj2iQaSmlrqqaVI7uw6oBh3klT0aHggC4yGlo3Z/bx6z6cYHl+lN9/gxJGETbtzjh1VppoDaJ9Ha3obuEDQg0GMUAqxVxZP8vPP2szLf/gRjIoR1qQVDCBldmCCXmekBY2kyV9+4PP86fvuINl9OUU2D+0pSASfCMbOIs1mSIlLi68aLBxKTqIFhW1B8q2YoTBWWQtUzrbMXiSciJn5nZxxO7BtgzOtyE/YAEWXLsUIJCnaaOGbM2ijE2B7LzR9wc628u1i7GNE/ViM7c6qA6SIeImfzLuqXqvBCq99zMfZtHI7smWG9ROLZL2E0UIfN2gEJdG2x5C2pzHkQUOvZZdKCHxXXXYOT3ns+agfkUgs92Ws/PKx59e5nEbS4rNfu4v/+kefxW45D+1MQ2sKms2gaCsyNG2ijQG46RC7fGxtinm4+gIZrePWPMb0Ylo4zlCwFU+LRP7eKDhjGLVmcGyBboY3WQguNmwA2Eo+I4bATTfaaNoMJJIXEiNsmWpC7qFR67j0BCSh9PR3hBg/tgzVCYmFqOJypcMZHnX6y4xGA9yGjOHJJhsvdqx+P2FmTlk+0yHbdS2SmKpLa6ymDv/fsW0ziqNQjxpHoqZqMdXoglwBadLg4IPHeNnrP8igsR2Z2YJvzEGzHehHayAlqM18I5b2NR2Od0G17QpIBtAcUpD+wNYAJYB6pVqiIk/SJqSz0EohbYKxIQYYGVfS8c9qDCRZoE5j9t1knV0zTRjliEuD7EDKjs8STqi7IM9ZIqb4YQqHOEc/7/GGW36EV8ys8oTD38ON4IEjMFzN6czDaOM1bNh+MdbnYA3GyIQSQRWciwozI1if1Hxi2eFeYIzhyPFFfua17+bgUot01w5cNoM0u5BlaGKj/00QSVHNQlbhxxodvIfCocUo+N60UQGL3o81ulqDpdVLrbtVkKQJaeSckxRs6GWoiKkYC7SKCfG0a1BXzzZha8fCcIj6VlQMuhiD7AT8nZT1uUqNhquwH4FCML7gK/5J3HZfg5dMfZY5f4K90wOu2A4PdC9k0yOeT9ruRFFqUst1Q/ldNlULJhYhAkQWSgKz5J2QJCmf+9Lt3Pz1E2SXPo48m8ZkHTTJUGuCKzA2pLzehIJNxhSgqg8mLWWV6kPLUcmBa83apSaqEq0yIa+CNwkkCZpmQepeU1iX4oYqiFeGFBr+GBVsnW7QaBjIR7VNNtVcipCnT6ShY0mK1kv6eDw8Bpt4VrNdvO34c+DE93nBM7bz5J95KmZgmdk4Q2Yt1hhqkzcmSXGRCuIoO92FcTMfNiF3A17wY4/lE7ee5n1fMqTz0+RJFlybRDFtva21oiziphuNXZwR9jWjGgs/XrSzOZaJttNoEFVfsRHUCuXgEWo1ktZqCVMyaqOC8+ct4iw4H6X2gtiyqMgRX0xWwhIrQvU69qnVBzaYxODbPUxnhsZsD9Oep9GcYsvWXWze2GO6m5JmKb60yGhRUud0+AGLUPt9ECVarFj+52uexiW7A+2Z2eh2THxYXzOUivLzYQ6FKcAUqHGoCRUMYiqGyojUFEFS+f3J9q4AhZTF2aR2NBpBpawu5YdR3u4tFH0etiNhqR8TDecmm9W9VihsjcYPrqGUtUtErYwKGMUnGZI20c4s2t6Ib82RNBs02hnTUx2yrIUhCc3P1UOVQdhQZ/mrnt/aSJgS9bTiyP2IDdMt3v26K5hmKUrBfSUW02pwh4ky8CiZia+JgSbgPDFYCqXqYQyqmdpwjzpLZjROVondkIEBSkJnv6fCyKphHhraqjweXyhGV7n0nB73HVujakIWP/7ZZ/WmRzCubA0KYFwQMbmYzsFsZ53pGYMmbWj3oDWDSTuAYE02PrIi1VQTKVuMIhqoGjT4lR6zpkjz+AjRCokIo6LgivO28acv345ffBCDRXwRsglNQpe9ylgbUhEesf5QJmYQVU0UKmO5eq320xoeFGSSId4I5cARgxAEv1WBr1VLeNWa4YeOHbOWvfMpdx1cAmNDghbVhmW2Vvcw4WB7h2oxlmKXG4IDP+Syc0aod5A08bYLSRdN0hrRUW8v93V56/gHmSQqj924IqTWCV87EYlRBm6dF197Pq/6oQbFyQWMWPCjoFcVX81oQIsK7dIJ8Wx9GICNKKeGxhMJWI4nIKBSYlZmvEkVEFTaihPUW1AbNsOVfQcecYLJLaz2eey+Jq0s484HB0FR6CLWhkXVot7WKeFSIWSCGiKOGZAwfAIdFmyb7jPfabK0mmFtRE5NwELOlqbWm9VkoqNdWFtdw4ipzWgYkxyqOgFje/EYEgrn+N2XXMzVexcoFgdYo2OVQ2n9Wkdvx2MSqiBR+mwZa3yqgrhUgKtOBtYyffZju5I4m0i1DmWHjcFFlHO4yE88ssehUwMOnibULN6NRcnle59NyAQkNMq2fQjIxgusD7hqj2W9DzqIxJ1ISbZOLOA459fY7xWb1dRjTMLNX/gaf/bnH8DaBs4Hvz9eMFPFITRA0knkX1tpytv/82VszU7jBh5j8rB6McvQsqHLFzG4uaDrQRFvxkGv6nOL7get6T1jb7Or5UTRzQUOoQAbepiJZyekNx5TJIHxGo2Y6eU87YrNfPGOU7hRhhXFiUzIYaTi3SdcUI3dQVA1eA19WBfuavPgyWE1TSQ8pKFmNLWBGpNC1uDdw3YnWY9f+fW/5fY77iVLWuTOnZUCKr4S05ZuSxjlBedtnuEdP7sZu3wcKWLVOwE/1IY0qYSF1xq1Ws38kYqYKeGcsl1p0qDiCfLBMNWZ6uAFLjkEZHGCkiNW0bUVnvGwJtOdFh/96mmwnahVLYkhh/oiAnGuNpyjdEFxjppGdFIHno1TI7ZuTDh60oMJey+xRjBScjn1hrTJzagLYNJmg2HR4ad/6U9ZW+tHDnc8dAM81paDnXwFYyRGGeQ5z7xyJ//9WS3cidNkmoAOQs7vbQy6vhJZhaJnUhFRVvwmslLiJFCtOp7KNjHBQMezMCrJYpQXVrCqLUCG+JFgikV+/tptrA8HfOmO09BM4mgcU0l6KpK/pg0NLsh5Ua+VnEO8h/WCc7dBu2FZWckrznU8kafWBaiTM+rqDQ3l7wvnkQ3n8M3b+7z2TX9DYhNyH2KNL7U6Ovm+XkNGZq0jLwp+/bqLeM6VA4anTpCIrxZa1YUkARc7EnVSVFDjdEs6UStxFQ9JUasAobG9CF+DLjyiHkOBqMH6FrqyzJMucDzhks18+ttHObqUYtO0cutlCytqwlQYX1rodZVkeKw58T5YebHCeTvaUCQUw/oC+2pyVQVbS0wxyw9aZTdJKGoAMSmazZHuvJi/eM83ee+HPksza1JogZFkXMzU5rcFY/HYCGQZEf7yFRdz4cYFimUhKYkMT4gJXsMYgVKKzhj3L7vuvWhIsM2449+WZ7XM74mbWQPpqhKuBO28QOFR7zB+idc+YzuC4QOfOYxnNjy/iYMDjasR/NFFTtYBPli99zVCY42dm1uMRg7ny2EYWk1WOkt+f5aioH46dAx4JT20OYfZfCmv+rUPcvc9+0nTDFcMA4t1tpwvJvMak6/cjdg03eVdr7qQKX8UX+SIujBiyAeXgq81XU+8T6yEY65f5fRnqR+86rjzs8RufOjcFMJwwpLsFyO45UWuPr/gGVedw/1HT/PJW1eQdgsnnqrrSBWjYEpl3tmVsHoVdRHg8gZfWEQLNk0FfrNsMsebiYlRZ0+DfMjMnFoFrgIkLbTZxcxu4Yzbws/8yrsYDvIAF3idmNap9eGsXqPSTVjPB1x57gb+5EWz+DMnAwajo5ia2liZ1uYY1YxAap9bavKQidYjqYmxqnrAjd0UPirnHFp4WpzmN56/CyMJf/rB21lYbZI0U5QEIVbQeZT+lJt+tixFSpyFAhGHOk9ihTRTGqmQmTxG/SDyrnO9lewCUxO3UpuTMBazYlM07eKyLunO8/jKd4a88a03hl6CMS8KYjCSRB+fhCknkgCWxFqGRc7PPHUPP//0lOLMUqgv3ChkJaUGRTWcakygYCsEQcNXdDeiUrHfpUC5HmzF17Q1Md0WdVix+DMLvPIpTZ5w4TbuO3aa99x8FOltxJU1Q0nvxkZzvMc7hxZRl3JxCUwXMX8u+6rciFSUdmLoZdAyAq4I00HKNkqtzXUtpx5OBFKdHBEAYBJM2kYaM+TZDHbPRfzhO77Dh//Pl2lkLUbqcBVMXC+kymrVxPRRcDn8wYv28bjdyxRLOUayEIh10ronbAEZV/n1eXU6McY0ug0/Zs9KuhbFeIfRlGJllYt3nOTXrzsfgD9533c4sTSPbTbwkqO2NgCQWkfOWfL4ShdkNMgsysFz1nsS55idypjveshBTFGloWM/JhEqjixRtfjubIcOJgkTTLIOtjGFtqbRufN55Rvey8EHjtFIMyio4TxMFFHlpFyRnFw8razN3/zChWxuHMWNPFaYcCmTXY1MKNRExu5JalIRH8fWcJYZlBWsSo5qQXd0kr94xT5me11uveswf/vpRcyGOVRzjGYBsigD+EQzpVS10USzUtB/Bv+JGIYjz2hYMNNtsmE2EA1hPKWb6K+SHzAzbdyqeRbsHmEMtSmadtB0Fju/gePru3j5f3s3rgiYvqvlhOOaYgxTiG+QCIxGAy7YPs2fv2Iruno0DngNbWxoUcWrkrCXSkY4PiAl+VQygmYCXokBt8KEPAlN/Jmj/N7L5njiRTsZ5iNe82dfZbXYAEmGs03UJmNVicbOHD8+ceYhlbCLZbyGPFrwjIbK8mrOdMNy4fYO5Ouxw08nRxBLvYL0URT7AyyQiDBKVBikKdLoouk06c7dfObLp3nLn/w9adLAaRGml5RTc2vFnYkTeYUEYxNGI8dzr9rF6380wZ06SWKImyQVAlkqEspiSv34izh4qnKr0Y2Np6gEt2vUk6ZKfuJBfvFphlc+/VwA/vg9X+dztwp2vhe1sDUldjmBtz7I46w4aeoHo9SgB2rNc+zYGiJw2XkziM0pNARifFn41OEJP5l2qtZIjNosUIkTRqxF0wa+2cU1OiQ7L+d//K8v8anPfI1G2qQoXFx0x0Ncer1/K3EUecFvvuhCnvPwNfIzSxhTjIcwqas99DjTKqmUShM6MdxqPB7ZYDDOYa0wOr7M8x875I9fdjGC5Qvfuo8b/vYgdvM5qDRDs7hEXWrsMyhjSEn1BuxqLA41lRxbTUgzqyniCffvP01RKFdcOMveLTm6XgQX5B+yIg+pAETqwbjeqBN7O61FTQpJB01n0PY0bv58XvH6D3Hk6CmyJKHwozExwnhm0Bhl8Bi1FKZANOFtP38xuzecQftgSozorGRfJ/4wTpd9pRqPjFg1L8Jh05z8xAo/csUi7/gvl5MmGfcfO8lL3/wFBq0tSNZE41g0LScBqB27bIqxJPGs/gBzdut9NUE2bXHH/UsMVvtsn2lz7cO7sLYamjS9VDP3fRxrqSWgho5TPYpq/k/VyFzjdiUxYXBq2sFlPZL5nRxemuU/vf5doTZQi1OPI/QKh2pbo60oPqKtFmFYFGydneb5V7Xxa30MNmRtDoQGqhJmd7hgZN6PAbdSsVxmsMYXYzWzTcmPr/LsRy7wvtc9jG7WZnGlzwtf+zH2L23GTvVwcSiU+rF0MSSUJvJaJUrAWa2nVSWsNdQwVn2tFncdchw+sEgi8LzHb2CqtUIxCkKqtUHwzYU6Cl/gvKdwnsI7nIYpV4Uqw9g5vrauoMlYN0TU2VgTlAdZB5d0SXaey8c/f4r/8acfopk2cS4ManKFi4rDHO+G+GKId8Pwsx3kbgg42lZgsBKqT5eAU/r9AhGLL8KGFnGMsdew6COUwgc57zDP6Ls2RiziLcXxo7z8KSM+8N+uoNdo0R8O+Mlf+0e+sn+KdH5TGEprDWJShJj9YDChgzu43NBchZjADfiaNHHcPu59lGxbcBnWJAwHhs9+9W4Q5dxt87zoKdO4hSXMVJd/+fpBHjh6il6jQyvLaGYZzaxBK2vSTDIaSYNW2qLXbAGOd37kW9DojoUFkQvwYoLkJEmh2cU1etidF/HmP/4y7/37z9BqNGhlLZqNNo1GRiNr0Ug7NLIOzaxLK+vQzJr0WlOsDVb52M37Ic1wPg8P2mzyqc93GJzu0Ok5sobQSD1ZU0mbStpSWomh3fIY1+bdX7qI07oDr3108RBvflGLt7/qCppJk5XBOi94zd/zqa/kpJu3khsLSTOoMqJ0sUx/tBrsVNS01UWEe85u0hOjpUQk9BPH7GFqjhv/6RAveuYy0/MdXvmcvdzyza/zvQMZB1e6POMVb+c1L3k852ybDwOY0Idc/dFfW+edH/oaH/+ax+zcg4uVZdk3ZdVEUqsJ1kJaoK0RbLyQl7zho3z+i/fw9KdcQbuRxAQs8LRak4VYC0srOX/1odv4+v3TmK0Gn4cYYVsJnznyaK7/oxVe/Kh7mU2GoQPa6ljDj7CG4Z9u38077nkSrgE7m6f4X6+7gGc9ZjdgOHriNC983Ue5+baEdOs+CmMxSRM1SbT+iBJomdMmAfYWibLUyB1bMxEWgy6oKMaUrpScq2CaXY4eaPCuv/8mv/5fnsIyCb//SxfwvF/+Gv3GHLcdOcVLX/PBME/Yn1V8lcwYDejswOy4KJJfkZaU8bBTsQZjHJgEMS2E6ThYO+Gv/uF+/uoDd4Bbr+57GU8riV+2AUkPNu7EbJsDhMx60BSfZdj57Xz08NV89I5dJKwFAZYbJ+bGCoXpQjEHPcv1T3P87qsfx+5Ns4DhK9/bz0+/7h+55/gG0u07KEwGcfFVkvCcXjBlgu8ENT6wgj5BjcbW10gj1IQpyRivKocQhR1UCZWx2bSFd3z4Hn7syYe59IIdXHHeFv7wv17KK3/zm9jZ3SS9LqO1JcRphCpqRYzNMI0O0tqANqeDzjK2dlqSMNRqqJAr5AECIR+FEedDoGjD1D5gANaRJRrmTviYuxsbdPomxbZ6JM051rUHhWWU52H46nAIAwvahmQbhY9ESichSYJqrhh6GK5xyWXT/PovXs31P3w5QoLTnL983y386lu/yVq6G7t9hsK20bQNJg0XRIgwgW0QNa9R0hPqq/AakYdWp0kAOY2bpIJMkBhah2k06bOR1/3+zXzk7c/H9Q3Pfco+8AWv+u3vMrQbSOd6+GHA4idumbApmrbQtAdZL1iqCeoDl+ewssLGqT67NsMF29rs2GjYPDdHO51nOBhx8vgSR4+scMeB09xxeIWlRYFsjqSXBg7XaNCiJk3yQsj7jtbMaS7atsIF53TZtSlj68w2Er+Z9f4OTh0/zpHjffYfPsm9R4ccPyNQFOzZnvALL7yan/3xRzIzFcYh3373YV7/1s/w0VuWYeM+ks40RdJGkhZYG/VIJVIcRziojRKdWielhFTZS7kZOgYSSnW0xxYaG8w03teiErSXngbJ3Ca+cc9pXnPDB/mr33oBCys5L3z6hczONXn1b9/K0VNT2NkmUmicO+er78dmqG2E0xCtRgcFezct8scv3sYj9vXYMtfGSvZvXHWTc++RRT7+xYO88xNHuPUukNkpjFWcT6C/yqXnpvzkUzbwrMefw0XbuyQ2+VdvaAHl+OkFbv7OAxw6vMhPPevhbJsLY9xOnl7gL979RX7/PXeyUkyTbNuHz1oUWROxnWoybrhMRKEoewfGGvTxBReMR11W/HCcDTdRNz37G78jWy54HaOFUNFU8gkHxQgdrpEM1ygeuI2f+/HN/NEbn8vq+ohuI+PQ0QXe8Oe38pEv59CYwrZtxSx5YyOUbKN+c4ixGX7hFO9+/WZ+6uoLKBiBMzGHrmE/1XSx0FaUGA9kDIsBf/LB23jL/z5B32yg4U7whpds4TU/cRmtLAVycg1zhsZCYB3PeYvcUmoFIcH7ER7DsWMnufGjt/K2v7+b++73sGUHSXcaNV181kCTRhgALkkNcyxTzBJpkfrkvxqLFv/Oe0fatXbp8EeLDz3i2VynNowsWz3VV39ubSpKbEMWA5Iito23DrP9At7+D/exuPxe3vbmnwAjbJ2f4n1vuZYP3HyAP3jv/dx+n0KzC90eibVAETa9cLRmegxy5REXC89+zG6Grh8wfnWISSKqyoSYN5AhwsgL3q2TmoRffcGV7Nx8Lz/3xi/zV29+NC98yvmMfM4gH2GsRUVJRUNWNTG0b4xNF0W4jKA/KPidm77H+z9zhAO3HoTOPOnujTjTxmWNeHobUf+fjhWA4gO1W7+Txo0n/Fecc6mTLaWaquhwbTBZB+S6XnV2a53TjldHWYvPmqhtkmzey02fHvC0n3k7d9x+gNlmSpF7fvLa3dz81ifw3jfs5OkPV1J3nGJhgWLV4VeHJB1Btm2k0HVe9aNb6TUy8EH/ExZfalej1Ij5qFBOEbIkw4uQFzk/8oRz+J1fvpDnXrMbl48w6smsDa9DUUn4ATLoMUFuPA6Y7nZYHDY4YC9jw5OfQ9LbSpF08K02YqcQ20JscJ0S783xvjZrouqn8xFuCPqiIAAcL2bkKkJpsLawNnGJT7LnxRfo9NYfg1xRb9QlYXJ6rZlNNJwIj8H22jx4VHn/P3yRQX+JR168jalWC5MlXLF3Ay+4dgvPfkSP87d7mmmfYnCatalNrK16Lp46wR++9HxSE1V4MilrKYe3KBqbtisxfiR9QnxZHzoeOLnG3m0ztBKJzfmW+iA4qVn85M/QSk9krXDB1ibv+vRRVltbyYpVRipI1g1NIDaNcyGk0ipJvDAQb8oJpOOZ0WgNbq44sXBhkKrHJMYOTn/a3/uuT7PxGhsGkfUPPYiujkd6ltdTiVS6fLEJYmM/lGmRzG1mtXMRb/mr+3j09X/LH/zt5zh97DgCpCblEedv5jXPO5+PvOlKfvO/XE5uPSye5pVPmaHXbOEKjZ00tRkMVfDSifkOZ49NMpHkXlvpU9McjicKSGi4nuQS5KzTBdYaRkXBedt7POeqDqPlNezGTUGm6S0+BtBQrshYJFCLT+G+yvJlEfOpfWgpySstMBqgbVf4Q5N8gJoDZrhSiMeoD7BdNUI+PqDGjAaTIEkP12hjulOkOy7k/rWt/Mrvf4tHPPfvePkb3sPHPvstTpxcRElYwfD+b/XJl5tcsGGBF1+7E69FwICYlDiOEco49LRS1skEYFg27wxGw7HEEVPTKsvEWPl/Da0dSxMNr/jhTbQ4zqDZImumqAt3SpqHUJu+JlEfQ/Bau/ZwAi6vTclyYq1dX6C1eOQuADad1AQRRt/44IFk28MO0NxwLjqKA/fHuLjEFpxSz+fSFFwHJKNggJ0SpNvhxGqfv/nwSf7mg59g27YGj7tkA/MX7OBfjl4C66d42Y/OMdPpMir6JJLGbMLUOtEVp7ErP85YM1IO1QsjNU28zUOra3Aljp4HL666iMFJeTFDOMWm7AUQrQQEXgIPXhQFjz53jqdfvJ8P3z2gN9VjeGIZ8Y3YX0DVaxDUG+P5cqr1wZUyqeSoD50rjNJoiCwfWFw79OnvBWXi7ZrwPG+5SYa6/tovm5nz9uEHXkWNSm20b3Uzaiw+xMd2IEEzg3cpUgyx3Qam3cHnW3iwv8wHP3Gc9PAcfnfKjt4ZXv7UKyPLJPSLgtyVAy8EayyphSSxNBJDyriD0rt4H5mxQQVXznTWGr4/8XnDoidmrGcauoLhKMc5cLGIS42QJgZrDalYfvkZe/j4bUfIZzeQnVwi9yPENMZDWE09xRwjIkZKdV8cg1u/fa8aGjj00DPq/Tc58f7j8Q4Zn3Di5nChxNriR1y+/mKHM1W34EMObmi+DrdQ2KjPDy2Y3liwKS53GGkhIjT2NOhe8EhOHTvBddfOUOSem799CDTBGyh8uBhTRFAXbmyyBrJE6LabzE+lbJhuVfl94bWySPEaetJqJY3xBmPDzLZh4Ti5vM6p5SFL6zmDAlwxbugwligxDC6uZZW922Z4xD7DV485ujMZo8VRaEHVeDeG85X6Rmuu00+40dosai1HgCreWqwWQv/0P4bJ9TdboEj4/DUOVKa/f/3/Wdiw/SDTO89hOPIYb6hd+1EFxVhgeJF4MY8Bk6CmCEUKRYAg8gGNndtZoUFDB1x98RzHl3PSNCPLLOoNRsJcB68eY7MoywyV+HLfc2p5nXsOrzHXsezdPsV0N8N7xyjqkEInS7B7I4pJlKW+49CxBU6vDONrLGJSGtaEaSf4oIKITeQS8+7RsKA/Uh673fLV/ev4mQ526TTOn3WbSDWEKXba14XJXse3CZa3CxpBVFVpGJYOLRX3ffGDAHz+5nLUqyhX32xPnrxp1Swfe5vVVETysNalmgCZGDakpQ8UwGqAZMnANBGboKTYZobdtIXhsue8rZY9O2YZaUKz1WXkDEMK1vIh/fURa+uOpX5Of+jwpBQmJW1mtDsptpVxct3ztTtPc9u9pxg5T2IC8JdYQQuwYhg55fYDC3z7+6c5vQomaZBmTbJGA0kDaDbKHcOhMhh61oeO9ZEn9wlOM1qdHiuDgsdc0qOZDRklM6SNDBkOIrY/VjSIL+UsMWNzPnzV+qxVQmrsAxbtLC0xS6fey+Hff5Dr1EK4yC2goZ+/xqEqo/N+6S/S5rZfKOZ3nKN534uKAR9VA4zvBa4EWUGdUHWriEclg2KF5sYuo6SHDJa49rHC4bvv42vfPsyhQ8scOzHg1FKf1dV18mEcK2ByOq2UTTPTbNs5zbnnb2Lfvq1s276RmakervAcXe1z4nsPcsV5G0mMkCWGRmJZ7Q/55n0nyTWl12ljBdb7Qw4dfJA7bnuQAwfPcOzYEidPLrI2LAIXYYQ0NUxPddiweZpd2+fZvKHDZQ/bwWPOsdx8pCCdm0YOHQefhet2zkpjH9IhVLvweTx4xKsmbaP9o8vJA1/7nRwVbnqznj03VLn+Rsu9f7pse4//b9rd9D5nrRP1RmPxMxYjlLO4kkrcVI4ZDqfZI2ZIunEXS4VDbMr7P3KMt588yqBIoTEb7vjKMpiLvIB6GMV7IY+vwveX4BO30U2/yt5tbZ7w+H1cffXD2H3uTvpr63z9zuNcsGsj4uHM+hr37D8NjWl6LcuhA0e4+ebb+cIt97H/wRX6rgOtGehuhPY+6DUhCd32gY8cwqEh3NMHd5LORx6kse0iZCqhaCaYdkIxGiHpWLAweRunVFrS0HxhxqPtg8zSCZLI4n2/Odh/wyGuu8Ry0w3uB98nfJ1abhKXXfPx9xVbrnoBozOFWknGeEpM48puSHwN6HLhOPb7dKZGNC6+kKVVjxkWiPPYVEgSwXiPy0e1QXaxujQGlQRDgsfhRwX50iKj4w/CkXuZayzxzCfv5Kd+8kn0Zuax5Jw+eYa5jbMoKctnFnjPOz/DR7/wAEtshO37SDZup9mbRdMkTLRVhw2D8eIcoHhdirV4k+JNEvoonOJNirQ9jcUzrBw4g2RtvM3Gs6GZnPVaTWmraiePOOdIZ2xy/LZbRp9/+pO57kblpusnminOus72zcqb1HT+5/WvXDPdS/ItF10mw2OFSiOJobfKjtS76jZrqbFgRpX8zEmat/fpjjxuOMIXA3yeMyocFDkURVh8De7N2rABYWp6A9IE2l2Sdo/mOTuR8/axvDbi3V+6g69892P8yi9ey7e+/DXuves+LrxoDxddfiG/9/ZvcEh303r045huptg8p+iv4I8eQ/rLuOGIIs9xeRjw5Es9kxDmG1mLpBk2C2xXmrUxHWHQHyA6j/cmAGvWAxat3ahRVsYljiYoUqjzzSmbLB85Lnd99iUgBTfdbv6VHv2JK7UN3OAb+950rp77I5/LZ3bu0Hy5EJHk7BtVx3cF+3jzUQGjNVg6iJzaj5XQ/oorxoxRDOxKXsNrYpA35VCkFLEZkrQwjTa21cF2ZpENmxgOIf/Cu/ErpwJC6VZhajtTT34xpt1Djz/AaPEUbn0ZHQ5RP8D7IcYVMdV1NW+tE3dbB7ghjOk3NsFbg3Y3IXOX4NMpxCRBpiTUrjh/6DU+4r2TpGHNyqkVjtz59OK2n/4y191ouel693+/0jxcr2rhepdtef3F7oof/bif3rubfLlAvcVYEfVROmhrjQwecTk6XMH0T6Ir96ODE2ixDkW84k9s/U6i8SXRESupyvba7R0iGYYMKymaTtPZeSFGh6ycOoqaBKOOqbl5nMlYOnI/ZrQQTpcbjPuIIXZtam26STpx1bpqTbtvQZM20ppHpvdAcws02vgkUKpVQVbegKMTlz0UJu0lrB49LQe+/Nzizl+65V9b/H9jA6D8pubut+xye574Tje392qVPuqcExGLgHE2ch5xAb1DR+uY4QK6dhKGa+D6USlQKsXGF52Nrxb01dy3II9xoe3U52EcmR+GllDTwrQ20t5+Plm3R2IMjoz+4jEGR+7GD47F3Dz2FNjYVyC2YqYmRo8xboeauLBBYktV2kNbG5HWBiRt4k0jjK6J91oKNmJRBepxGETSrjELh75VPPjlF3PHr9zB1W9K+PwNxb+2zMK/+es6Czc5ILGP/+SbZeqcX9XeTOrcguKNF3EGrARoIPSX4Qo0X4d8DfJ+GKpH7dYhkfGdi1pTypab4GP3iQ/BEleAGyBuDT/qBywobUHSwIgJHezFAClW8YmFRgdMEzVpkIvEsQMqNkpazlr8cgNE61BeKCaTNiQdJO2giQGTjkkerdpsPJoISdPY0Spy5sjb8i++7lfhu2v/luX/OzcgxgT5DY8qyQXvuFK2nP9GnZp/Fs0pnB+gvnDxIncxXk3olS6EYoD6Idb7SppXNUmIVBtQqbIZo4Yau1sEB87hY8+ajNbCxhbrtbbGUHtI0oVGL8hFbKO6N1jivCApR91UbpDagtfG2EucgmUCF2BoQNJArWrgB4pQfmmCkcSKbaLFiHTh5BeT5QfevPbtF/xzeMMQS/9vq/vv2ID4uuvUcFMYwde88j1XF+2tr9TO/DO1NT2FSVEZBe2OVyhyxOeoz0MZ7nUMUNUvg5DJUb5SUnbVhZ5FbB50qB9CMUCKPhR9tBhUro2kiaZdSFqIbYAJhVMYpxBI83pjoRIHMFVob63AiqRx+H4bDqxNgpBYglsTGogWMFrKzWr/c8nqwb9Y/9YL/6GWyvsfSMX9Bzag4qp4E3BDUFW1tv/JjmLr1ieQdJ/gWtNXSGr3qDJD4luIl/GlFbELRXSiJbHud8MNp3FcTKWGjmNzXLxxw+eIG6BuhGocfCQJapqILceLZcFVqKkNA6Gq5n/Qo5dqu/Hfm0rVoXHGmRb5yHi/KK44wtr67eKXb5E1/7nRnT/1/WqszfPe/391Of/BDagFaK6jPBHlr+npN82sz2/Z6Ke6M4lbaylFipat4rlEJjxWIElclSDfLpxRKGJx0gT1onhxDLGs4TQPr3WpUKhgvVAMQXIlaSqkam0HaAZFlHh1hYPExJ1PSKwJbcQUFDiSoNbEIlIviVzAqhWMJn7KSWN63XNqMTt25uTqsf9+ctJDq+GOm+T/deHLX/8fasyYF8OzQ3oAAAAASUVORK5CYII=';

function isSubjectWithGrade(category) {
    return category === SUBJECT_KNTT;
}

// Các bài đã tick + các bài/chủ đề thầy cô tự nhập (mỗi dòng một mục)
function getSelectedLessons() {
    const ticked = Array.from(document.querySelectorAll('#ai-lessons input.ai-lesson:checked')).map(c => c.value);
    const extraEl = document.getElementById('ai-lessons-extra');
    const typed = extraEl ? extraEl.value.split('\n').map(x => x.trim()).filter(x => x.length > 0) : [];
    return ticked.concat(typed);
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
        d.style = 'position:fixed; top:60px; right:15px; z-index:9999999; background:#dc3545; color:#fff; padding:6px 10px; border-radius:6px; font:12px Arial; max-width:260px;';
        d.textContent = 'AI SMAS lỗi: ' + ((e && e.message) || e);
        document.body.appendChild(d);
    } catch (_) {}
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
let miniTimer = null;
function setStatus(msg) {
    const el = document.getElementById('ai-stt');
    if (el) el.innerText = msg;
    // Khi bảng đang thu gọn thì hiện trạng thái ở khung nhỏ dưới logo
    const mini = document.getElementById('ai-mini');
    const panel = document.getElementById('ai-smas-panel');
    if (mini && panel) {
        if (panel.style.display === 'none') {
            mini.innerText = msg;
            mini.style.display = 'block';
            clearTimeout(miniTimer);
            if (msg.indexOf('HOÀN THÀNH') !== -1) miniTimer = setTimeout(() => { mini.style.display = 'none'; }, 10000);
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
                nldtCols = (mode === 'GK') ? [2, 3, 4, 5, 6] : [7, 9, 10, 11, 12];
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

/* ============================== CÂU LỆNH GỬI GEMINI ============================== */
function buildPrompt(category, dataForAI, note) {
    let subjectContext = "";
    if (isSubjectWithGrade(category)) {
        const grade = document.getElementById('ai-grade').value;
        const lessons = getSelectedLessons();
        const subjectName = document.getElementById('ai-subject').value;
        const focus = getFocus(subjectName);
        const lessonText = lessons.length > 0
            ? `\n         Các bài học đã học trong giai đoạn này:\n         - ${lessons.join('\n         - ')}\n         Chỉ dùng danh sách bài trên để hiểu em đã được học những nội dung và kĩ năng gì. TUYỆT ĐỐI không ghi tên bài, số bài, tên chủ đề trong nhận xét; chỉ nhận xét về kiến thức, kĩ năng, thái độ của em.`
            : "";
        subjectContext = `
         Bối cảnh: môn ${subjectName} lớp ${grade}, sách Kết nối tri thức với cuộc sống.${lessonText}
         Khi nhận xét hãy gắn với đặc trưng môn học như: ${focus}.
         Chỉ nhắc đến nội dung thuộc đúng các bài đã nêu${lessons.length > 0 ? "" : " và chương trình lớp " + grade}, không nêu kiến thức ngoài chương trình, không bịa chi tiết cụ thể.
         Mỗi em dùng cách diễn đạt khác nhau, tránh lặp lại y hệt.
         Không nhắc tên lớp, tên sách, tên môn học, tên bài hay tên chủ đề trong nhận xét.`;
    }

    return `Viết đúng ${dataForAI.length} dòng nhận xét cho nội dung "${category}". 
         Mỗi em 1 dòng, bắt đầu bằng "Em ". 
         Câu nhận xét như giáo viên viết thật.
        Quy tắc: Mức T thì khen.
         Mức H/Đ thì khen nhẹ và nêu hướng phát huy.không dùng từ giỏi, rất tốt, tốt, xuất săc, nổi bậc.
         Mức C thì nêu hạn chế, nêu hướng khắc phục.${subjectContext}
         Dữ liệu mức đạt từng em:
         ${dataForAI.join('\n')}
         Ghi chú thêm: ${note}.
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
                simulatePaste(field, lines[idx]);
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
    const IS_MY_WINDOW = (window.name === 'GeminiWindow') || !!window.opener;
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

/* ============================== GIAO DIỆN ============================== */
function createAIPanel() {
    if (document.getElementById('ai-smas-container')) return;
    const container = document.createElement('div');
    container.id = 'ai-smas-container';
    container.style = 'position:fixed; top:10px; right:15px; z-index:9999999; font-family:Arial;';

    const panel = document.createElement('div');
    panel.id = 'ai-smas-panel';
    panel.style = 'background:white; border:2px solid #28a745; padding:10px; border-radius:10px; width:300px; box-sizing:border-box; max-height:calc(100vh - 75px); overflow-y:auto; box-shadow:0 0 20px rgba(0,0,0,0.5); color:black; display:none; clear:both;';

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
    mini.style = 'display:none; clear:both; float:right; margin-top:5px; max-width:230px; background:white; color:#222; border:1px solid #28a745; border-radius:6px; padding:4px 8px; font-size:11px; box-shadow:0 2px 8px rgba(0,0,0,0.3);';

    const panelHTML = `
        <h3 style="margin:0 0 6px 0; color:#28a745; text-align:center; font-size:14px;"><img id="ai-logo-head" style="display:none; height:22px; width:22px; vertical-align:middle; margin-right:6px; border-radius:5px;">SMAS TỰ ĐỘNG</h3>

        <select id="ai-category" style="width:100%; padding:6px; border-radius:5px; border:1px solid #ccc; font-size:13px; cursor:pointer; font-weight:bold; color:#333;">
            <option value="Môn học">Môn học</option>
            <option value="${SUBJECT_KNTT}">${SUBJECT_KNTT}</option>
            <option value="Phẩm chất">Phẩm chất</option>
            <option value="Năng lực chung">Năng lực chung</option>
            <option value="Năng lực đặc thù (Lớp 1,2)">Năng lực đặc thù (Lớp 1,2,)</option>
            <option value="Năng lực đặc thù (Lớp 3,4,5)">Năng lực đặc thù (Lớp 3,4,5)</option>
        </select>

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
            <textarea id="ai-lessons-extra" style="width:100%; height:34px; margin-top:5px; font-size:11px; box-sizing:border-box; padding:4px;" placeholder="Nhập thêm bài hoặc chủ đề đã học (mỗi dòng một mục)..."></textarea>
            <div id="ai-lesson-count" style="font-size:11px; color:#666; margin-top:3px;">Chưa chọn bài (nhận xét chung).</div>
        </div>

        <div style="margin:6px 0; display:flex; align-items:center; gap:4px; border:1px solid #ddd; padding:4px 8px; border-radius:5px; background:#f9f9f9;">
            <input type="radio" id="m-gk" name="ai-mode" value="GK"> <label for="m-gk" style="font-size:12px; cursor:pointer;">Giữa kỳ</label>
            <input type="radio" id="m-ck" name="ai-mode" value="CK" checked style="margin-left:10px;"> <label for="m-ck" style="font-size:12px; cursor:pointer;">Cuối kỳ</label>
        </div>
        <textarea id="ai-user-prompt" style="width:100%; height:38px; margin-bottom:6px; font-size:12px; box-sizing:border-box;" placeholder="Ghi chú thêm nội dung khen/nhắc nhở..."></textarea>
        <button id="btn-run-auto" style="width:100%; padding:9px; background:#28a745; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">🚀 BẮT ĐẦU GHI</button>
        <p id="ai-stt" style="font-size:11px; margin:5px 0; text-align:center; color:blue;">Sẵn sàng!</p>

        <details id="ai-more" style="font-size:11px; border-top:1px dashed #ccc; padding-top:4px;">
            <summary style="cursor:pointer; color:#555;">⚙️ Tùy chọn / ghi thủ công</summary>
            <label style="display:flex; align-items:center; gap:6px; color:#555; margin:6px 0; cursor:pointer;">
                <input type="checkbox" id="ai-auto-send" checked> Tự động dán &amp; gửi sang Gemini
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

        <hr style="border:0; border-top:1px solid #eee; margin:6px 0;">
        <div style="display:flex; justify-content:space-between; font-size:12px; color:#333; font-weight:bold; padding:0 5px;">
            <span>Trần Trọng Kim</span>
            <span>096 45678 06</span>
        </div>
    `;

    container.appendChild(toggleBtn);
    container.appendChild(mini);
    document.body.appendChild(container);   // hiện logo trước
    setHTML(panel, panelHTML);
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
    const extraEl = document.getElementById('ai-lessons-extra');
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
            note.textContent = 'Môn này chưa có danh sách bài. Thầy/cô nhập các bài hoặc chủ đề đã học vào ô bên dưới (nếu cần).';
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

    categoryEl.onchange = () => {
        const on = isSubjectWithGrade(categoryEl.value);
        subjectBox.style.display = on ? 'block' : 'none';
        if (on && subjectEl.options.length === 0) fillSubjects();
    };
    gradeEl.onchange = () => { bus.set('lastGrade', gradeEl.value); extraEl.value = ''; fillSubjects(); };
    subjectEl.onchange = () => { bus.set('lastSubject', subjectEl.value); extraEl.value = ''; fillLessons(); };
    extraEl.oninput = updateCount;
    btnAll.onclick = () => setAllLessons(true);
    btnNone.onclick = () => setAllLessons(false);

    // Khôi phục lớp đã chọn lần trước
    const savedGrade = bus.get('lastGrade', '3');
    if (['1', '2', '3', '4', '5'].includes(String(savedGrade))) gradeEl.value = String(savedGrade);
    fillSubjects();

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

        geminiWin = window.open("https://gemini.google.com/app", "GeminiWindow", "width=255,height=490,left=0,top=158");

        if (auto) {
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
    distributeComments(obj.text).then(() => finishRun(obj.runId));
}
function handleSendStatus(v) {
    if (!v || !currentRun) return;
    const parts = String(v).split(':');
    if (parts[1] !== currentRun.id) return;
    if (parts[0] === 'ok') setStatus('⏳ Đã gửi, đang chờ Gemini trả lời...');
    else if (parts[0] === 'fail') setStatus('⚠️ Không tự gửi được. Nội dung đã sao chép sẵn: qua Gemini bấm Ctrl+V rồi Enter.');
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
        setInterval(() => { try { createAIPanel(); } catch (e) { showFatal(e); } }, 3000);
    }
}

})();
