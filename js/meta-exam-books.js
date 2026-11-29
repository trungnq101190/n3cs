// Cấu trúc 3 đề thi: đề → phần thi → nhóm câu (ids trỏ vào data/exam-questions.json)
const META=[
  {
    "id": "e1",
    "label": "Đề 1 · N3 Chuyên sâu cuối khóa",
    "note": "Đáp án do Claude giải, chưa đối chiếu với đáp án chính thức.",
    "sections": [
      {
        "id": "v",
        "name": "Từ vựng · Chữ Hán",
        "note": "Trang không hiện chỗ gạch chân; target_word là từ được hỏi suy ra từ các đáp án.",
        "groups": [
          {
            "label": "問題1 · Cách đọc chữ Hán",
            "rail": "問題1",
            "type": "kanji_reading",
            "instr": "Chọn cách đọc đúng của từ được hỏi",
            "title": "",
            "summary": "",
            "ids": ["e1-v-1", "e1-v-2", "e1-v-3", "e1-v-4", "e1-v-5", "e1-v-6", "e1-v-7", "e1-v-8"]
          },
          {
            "label": "問題2 · Viết chữ Hán",
            "rail": "問題2",
            "type": "kanji_writing",
            "instr": "Chọn chữ Hán đúng cho từ viết bằng hiragana",
            "title": "",
            "summary": "",
            "ids": ["e1-v-9", "e1-v-10", "e1-v-11", "e1-v-12", "e1-v-13", "e1-v-14"]
          },
          {
            "label": "問題3 · Điền từ theo ngữ cảnh",
            "rail": "問題3",
            "type": "context_fill",
            "instr": "Chọn từ điền vào chỗ trống",
            "title": "",
            "summary": "",
            "ids": ["e1-v-15", "e1-v-16", "e1-v-17", "e1-v-18", "e1-v-19", "e1-v-20", "e1-v-21", "e1-v-22", "e1-v-23", "e1-v-24", "e1-v-25"]
          },
          {
            "label": "問題4 · Từ đồng nghĩa",
            "rail": "問題4",
            "type": "paraphrase",
            "instr": "Chọn từ gần nghĩa nhất với từ được hỏi",
            "title": "",
            "summary": "",
            "ids": ["e1-v-26", "e1-v-27", "e1-v-28", "e1-v-29", "e1-v-30"]
          },
          {
            "label": "問題5 · Cách dùng từ",
            "rail": "問題5",
            "type": "usage",
            "instr": "Chọn câu dùng từ đúng",
            "title": "",
            "summary": "",
            "ids": ["e1-v-31", "e1-v-32", "e1-v-33", "e1-v-34", "e1-v-35"]
          }
        ]
      },
      {
        "id": "g",
        "name": "Ngữ pháp",
        "note": "",
        "groups": [
          {
            "label": "問題1 · Điền ngữ pháp",
            "rail": "問題1",
            "type": "grammar_fill",
            "instr": "Chọn đáp án điền vào chỗ trống",
            "title": "",
            "summary": "",
            "ids": ["e1-g-1", "e1-g-2", "e1-g-3", "e1-g-4", "e1-g-5", "e1-g-6", "e1-g-7", "e1-g-8", "e1-g-9", "e1-g-10", "e1-g-11", "e1-g-12", "e1-g-13"]
          },
          {
            "label": "問題2 · Sắp xếp câu",
            "rail": "問題2",
            "type": "sentence_order",
            "instr": "Sắp xếp 4 mảnh, chọn mảnh ở vị trí ★ (vị trí thứ 3)",
            "title": "",
            "summary": "",
            "ids": ["e1-g-14", "e1-g-15", "e1-g-16", "e1-g-17", "e1-g-18"]
          },
          {
            "label": "問題3 · Ngữ pháp trong đoạn văn",
            "rail": "問題3",
            "type": "text_grammar",
            "instr": "Điền vào đoạn văn",
            "title": "",
            "summary": "Người dọn vệ sinh kể gần đây thấy chai trà, vỏ cơm nắm trong buồng toilet văn phòng; có vẻ có người ăn ở đó vì đó là nơi duy nhất trong công ty được ở một mình.",
            "ids": ["e1-g-19", "e1-g-20", "e1-g-21", "e1-g-22"]
          }
        ]
      },
      {
        "id": "r",
        "name": "Đọc hiểu",
        "note": "Bài đọc trên trang là ảnh; chỉ lưu tóm tắt tiếng Việt, không chép nguyên văn.",
        "groups": [
          {
            "label": "問題4 · Đoản văn",
            "rail": "問題4",
            "type": "short_passage",
            "instr": "Đọc đoạn ngắn và trả lời",
            "title": "",
            "summary": "",
            "ids": ["e1-r-23", "e1-r-24", "e1-r-25", "e1-r-26"]
          },
          {
            "label": "問題5 · Trung văn (1) 日本の乗り物",
            "rail": "問題5 (1)",
            "type": "mid_passage",
            "instr": "Đọc bài vừa và trả lời",
            "title": "(1) 日本の乗り物",
            "summary": "Tàu Nhật đúng giờ, thành phố lớn chạy nhiều chuyến; nhiều loại tàu nên dễ lên nhầm; có nhiều cách đi; đổi tàu metro Tokyo phức tạp, ra ngoài ga đổi tàu phải qua cổng riêng, ra cổng khác sẽ bị thu vé; nên đọc tờ hướng dẫn đa ngôn ngữ.",
            "ids": ["e1-r-27", "e1-r-28", "e1-r-29"]
          },
          {
            "label": "問題5 · Trung văn (2) あいさつ",
            "rail": "問題5 (2)",
            "type": "mid_passage",
            "instr": "Đọc bài vừa và trả lời",
            "title": "(2) あいさつ",
            "summary": "Chào hỏi là hành vi nghi lễ ở đầu và cuối giao tiếp (おはよう… おやすみ; gặp nhau 'lâu quá' … chia tay 'hẹn gặp lại'), gồm cả lời nói lẫn cử chỉ như cúi đầu.",
            "ids": ["e1-r-30", "e1-r-31", "e1-r-32"]
          },
          {
            "label": "問題6 · Trường văn",
            "rail": "問題6",
            "type": "long_passage",
            "instr": "Đọc bài dài và trả lời",
            "title": "",
            "summary": "Người viết ngồi nhiều giờ nên đau cổ, vai, lưng. Trang web cho biết: ngồi suốt thì mỏi từ cổ trở lên và từ gối trở xuống; đứng suốt thì mỏi chân dưới gối; đổi tư thế thì toàn thân ít mỏi. Một công ty dùng bàn chỉnh độ cao: người khó ở giảm, giao tiếp tăng, họp đứng nhiều ý tưởng và xong sớm. Người viết muốn công ty mình cũng dùng bàn như vậy.",
            "ids": ["e1-r-33", "e1-r-34", "e1-r-35", "e1-r-36"]
          },
          {
            "label": "問題7 · Tìm thông tin",
            "rail": "問題7",
            "type": "info_retrieval",
            "instr": "Tìm thông tin trong bảng lịch lớp máy tính tháng 3",
            "title": "",
            "summary": "Luyện gõ: thứ hai 14:00, thứ tư 10:00, 1 lần 1.000 yên, giáo trình 500 yên. Nhập môn: ngày 6, 13, 20, 27 (thứ sáu) buổi sáng, 6.000 yên gồm giáo trình. 'Máy tính lần đầu': ngày 4, miễn phí.",
            "ids": ["e1-r-37", "e1-r-38"]
          }
        ]
      }
    ]
  },
  {
    "id": "e2",
    "label": "Đề 2 · N3 Chuyên sâu giữa khóa",
    "note": "Đáp án do Claude giải, chưa đối chiếu với đáp án chính thức. Số câu Ngữ pháp và Đọc hiểu đánh liên tục 36–73 như trên trang.",
    "sections": [
      {
        "id": "v",
        "name": "Từ vựng · Chữ Hán",
        "note": "Trang không hiện chỗ gạch chân; target_word là từ được hỏi suy ra từ các đáp án.",
        "groups": [
          {
            "label": "問題1 · Cách đọc chữ Hán",
            "rail": "問題1",
            "type": "kanji_reading",
            "instr": "Chọn cách đọc đúng của từ được hỏi",
            "title": "",
            "summary": "",
            "ids": ["e2-v-1", "e2-v-2", "e2-v-3", "e2-v-4", "e2-v-5", "e2-v-6", "e2-v-7", "e2-v-8"]
          },
          {
            "label": "問題2 · Viết chữ Hán",
            "rail": "問題2",
            "type": "kanji_writing",
            "instr": "Chọn chữ Hán đúng cho từ viết bằng hiragana",
            "title": "",
            "summary": "",
            "ids": ["e2-v-9", "e2-v-10", "e2-v-11", "e2-v-12", "e2-v-13", "e2-v-14"]
          },
          {
            "label": "問題3 · Điền từ theo ngữ cảnh",
            "rail": "問題3",
            "type": "context_fill",
            "instr": "Chọn từ điền vào chỗ trống",
            "title": "",
            "summary": "",
            "ids": ["e2-v-15", "e2-v-16", "e2-v-17", "e2-v-18", "e2-v-19", "e2-v-20", "e2-v-21", "e2-v-22", "e2-v-23", "e2-v-24", "e2-v-25"]
          },
          {
            "label": "問題4 · Từ đồng nghĩa",
            "rail": "問題4",
            "type": "paraphrase",
            "instr": "Chọn từ gần nghĩa nhất với từ được hỏi",
            "title": "",
            "summary": "",
            "ids": ["e2-v-26", "e2-v-27", "e2-v-28", "e2-v-29", "e2-v-30"]
          },
          {
            "label": "問題5 · Cách dùng từ",
            "rail": "問題5",
            "type": "usage",
            "instr": "Chọn câu dùng từ đúng",
            "title": "",
            "summary": "",
            "ids": ["e2-v-31", "e2-v-32", "e2-v-33", "e2-v-34", "e2-v-35"]
          }
        ]
      },
      {
        "id": "g",
        "name": "Ngữ pháp",
        "note": "",
        "groups": [
          {
            "label": "問題1 · Điền ngữ pháp",
            "rail": "問題1",
            "type": "grammar_fill",
            "instr": "Chọn đáp án điền vào chỗ trống",
            "title": "",
            "summary": "",
            "ids": ["e2-g-36", "e2-g-37", "e2-g-38", "e2-g-39", "e2-g-40", "e2-g-41", "e2-g-42", "e2-g-43", "e2-g-44", "e2-g-45", "e2-g-46", "e2-g-47", "e2-g-48"]
          },
          {
            "label": "問題2 · Sắp xếp câu",
            "rail": "問題2",
            "type": "sentence_order",
            "instr": "Sắp xếp 4 mảnh, chọn mảnh ở vị trí ★ (vị trí thứ 3)",
            "title": "",
            "summary": "",
            "ids": ["e2-g-49", "e2-g-50", "e2-g-51", "e2-g-52", "e2-g-53"]
          },
          {
            "label": "問題3 · Ngữ pháp trong đoạn văn おひとり様",
            "rail": "問題3 おひと",
            "type": "text_grammar",
            "instr": "Điền vào đoạn văn",
            "title": "おひとり様",
            "summary": "Từ 'một mình' gợi cảm giác cô đơn, nhưng nay ở Nhật thịnh hành 'おひとり様' (tour, karaoke, thịt nướng, lẩu, osechi cho một người). Xã hội chuyển từ gia đình hạt nhân sang cá nhân; 'おひとり様' mang hình ảnh tích cực là thoải mái.",
            "ids": ["e2-g-54", "e2-g-55", "e2-g-56", "e2-g-57"]
          }
        ]
      },
      {
        "id": "r",
        "name": "Đọc hiểu",
        "note": "Bài đọc trên trang là ảnh; chỉ lưu tóm tắt tiếng Việt, không chép nguyên văn.",
        "groups": [
          {
            "label": "問題4 · Đoản văn",
            "rail": "問題4",
            "type": "short_passage",
            "instr": "Đọc đoạn ngắn và trả lời",
            "title": "",
            "summary": "",
            "ids": ["e2-r-58", "e2-r-59", "e2-r-60", "e2-r-61"]
          },
          {
            "label": "問題5 · Trung văn (1) ワーキングメモリ",
            "rail": "問題5 (1)",
            "type": "mid_passage",
            "instr": "Đọc bài vừa và trả lời",
            "title": "(1) ワーキングメモリ",
            "summary": "Đang nấu mà nghe điện thoại thì làm cháy đồ, đang học mà bị bắt chuyện thì quên mình nghĩ gì. Trí nhớ làm việc giữ việc đang làm ở trạng thái nhớ lại được trong khi xử lý việc khác; sức giữ có giới hạn, vượt quá thì quên.",
            "ids": ["e2-r-62", "e2-r-63", "e2-r-64"]
          },
          {
            "label": "問題5 · Trung văn (2) 携帯電話の回収",
            "rail": "問題5 (2)",
            "type": "mid_passage",
            "instr": "Đọc bài vừa và trả lời",
            "title": "(2) 携帯電話の回収",
            "summary": "Điện thoại chứa nhiều kim loại quý mà Nhật phải nhập khẩu; lấy ra tái chế được nên điện thoại cũ là tài nguyên, gọi là 'mỏ đô thị'. Nhiều người giữ máy cũ làm máy ảnh, danh bạ nên khó thu hồi, vì vậy có chiến dịch thu hồi.",
            "ids": ["e2-r-65", "e2-r-66", "e2-r-67"]
          },
          {
            "label": "問題6 · Trường văn",
            "rail": "問題6",
            "type": "long_passage",
            "instr": "Đọc bài dài và trả lời",
            "title": "",
            "summary": "Combini có ở mọi nơi, ngoài bán hàng còn có ATM, đóng tiền điện ga, gửi đồ, in ảnh, đặt món giao tận nơi. Mọi lứa tuổi đều dùng vì tiện, nhưng lý do đâu chỉ là tiện. Một cửa hàng trưởng nói điều quan trọng nhất là nghĩ kỹ cho khách. Khách thấy 'quán dễ chịu, lần sau lại đến' vì cảm nhận được sự quan tâm đó.",
            "ids": ["e2-r-68", "e2-r-69", "e2-r-70", "e2-r-71"]
          },
          {
            "label": "問題7 · Tìm thông tin",
            "rail": "問題7",
            "type": "info_retrieval",
            "instr": "Tìm thông tin trong tờ quảng cáo S マート tháng 6",
            "title": "",
            "summary": "Phiếu giảm giá chỉ dùng 18:00–24:00; mỗi người 1 tờ quảng cáo; 1 phiếu giảm cho 1 món. 2–14/6: sô-cô-la giảm 30 yên, donut giảm 20 yên. 15–28/6: kem giảm 20 yên, cà phê nóng giảm 30 yên.",
            "ids": ["e2-r-72", "e2-r-73"]
          }
        ]
      }
    ]
  },
  {
    "id": "e3",
    "label": "Đề 3 · JLPT N3 – đề mẫu",
    "note": "Đáp án do Claude giải, chưa đối chiếu với đáp án chính thức. Không có phần Nghe hiểu.",
    "sections": [
      {
        "id": "v",
        "name": "Từ vựng · Chữ Hán",
        "note": "",
        "groups": [
          {
            "label": "問題1 · Cách đọc chữ Hán",
            "rail": "問題1",
            "type": "kanji_reading",
            "instr": "Chọn cách đọc đúng của từ gạch chân",
            "title": "",
            "summary": "",
            "ids": ["e3-v-1", "e3-v-2", "e3-v-3", "e3-v-4", "e3-v-5", "e3-v-6", "e3-v-7", "e3-v-8"]
          },
          {
            "label": "問題2 · Viết chữ Hán",
            "rail": "問題2",
            "type": "kanji_writing",
            "instr": "Chọn chữ Hán đúng cho từ gạch chân",
            "title": "",
            "summary": "",
            "ids": ["e3-v-9", "e3-v-10", "e3-v-11", "e3-v-12", "e3-v-13", "e3-v-14"]
          },
          {
            "label": "問題3 · Điền từ theo ngữ cảnh",
            "rail": "問題3",
            "type": "context_fill",
            "instr": "Chọn từ điền vào chỗ trống",
            "title": "",
            "summary": "",
            "ids": ["e3-v-15", "e3-v-16", "e3-v-17", "e3-v-18", "e3-v-19", "e3-v-20", "e3-v-21", "e3-v-22", "e3-v-23", "e3-v-24", "e3-v-25"]
          },
          {
            "label": "問題4 · Từ đồng nghĩa",
            "rail": "問題4",
            "type": "paraphrase",
            "instr": "Chọn cách nói gần nghĩa nhất với phần gạch chân",
            "title": "",
            "summary": "",
            "ids": ["e3-v-26", "e3-v-27", "e3-v-28", "e3-v-29", "e3-v-30"]
          },
          {
            "label": "問題5 · Cách dùng từ",
            "rail": "問題5",
            "type": "usage",
            "instr": "Chọn câu dùng từ đúng",
            "title": "",
            "summary": "",
            "ids": ["e3-v-31", "e3-v-32", "e3-v-33", "e3-v-34", "e3-v-35"]
          }
        ]
      },
      {
        "id": "g",
        "name": "Ngữ pháp",
        "note": "",
        "groups": [
          {
            "label": "問題1 · Điền ngữ pháp",
            "rail": "問題1",
            "type": "grammar_fill",
            "instr": "Chọn đáp án điền vào chỗ trống",
            "title": "",
            "summary": "",
            "ids": ["e3-g-1", "e3-g-2", "e3-g-3", "e3-g-4", "e3-g-5", "e3-g-6", "e3-g-7", "e3-g-8", "e3-g-9", "e3-g-10", "e3-g-11", "e3-g-12", "e3-g-13"]
          },
          {
            "label": "問題2 · Sắp xếp câu",
            "rail": "問題2",
            "type": "sentence_order",
            "instr": "Sắp xếp 4 mảnh, chọn mảnh ở vị trí ★",
            "title": "",
            "summary": "",
            "ids": ["e3-g-14", "e3-g-15", "e3-g-16", "e3-g-17", "e3-g-18"]
          },
          {
            "label": "問題3 · Ngữ pháp trong đoạn văn 日本人の天気の話",
            "rail": "問題3 日本人",
            "type": "text_grammar",
            "instr": "Điền vào bài văn",
            "title": "日本人の天気の話",
            "summary": "Du học sinh nhận thấy người Nhật hay nói chuyện thời tiết sau lời chào; ban đầu không hiểu. Một sáng mùa đông tự nhiên buột miệng 'lạnh nhỉ', rồi câu chuyện lan sang đồ ăn, quần áo mùa đông. Nhật có bốn mùa nên người ta quan tâm thời tiết; chuyện thời tiết lại dễ nói với bất kỳ ai.",
            "ids": ["e3-g-19", "e3-g-20", "e3-g-21", "e3-g-22", "e3-g-23"]
          }
        ]
      },
      {
        "id": "r",
        "name": "Đọc hiểu",
        "note": "Chỉ lưu tóm tắt tiếng Việt của bài đọc, không chép nguyên văn.",
        "groups": [
          {
            "label": "問題4 · Đoản văn",
            "rail": "問題4",
            "type": "short_passage",
            "instr": "Đọc đoạn ngắn và trả lời",
            "title": "",
            "summary": "",
            "ids": ["e3-r-24", "e3-r-25", "e3-r-26", "e3-r-27"]
          },
          {
            "label": "問題5 · Trung văn (1) 同じ本を買う失敗",
            "rail": "問題5 (1)",
            "type": "mid_passage",
            "instr": "Đọc bài vừa và trả lời",
            "title": "(1) 同じ本を買う失敗",
            "summary": "Đang đọc sách mới mua thì thấy quen, tìm trên giá thì đã có và từng đọc. Sách dở thì tiếc tiền; sách hay mà quên thì còn thấy chán chính mình. Có thể lại mắc lỗi này nhưng vẫn không bỏ được việc đi hiệu sách.",
            "ids": ["e3-r-28", "e3-r-29", "e3-r-30"]
          },
          {
            "label": "問題5 · Trung văn (2) 貸し傘",
            "rail": "問題5 (2)",
            "type": "mid_passage",
            "instr": "Đọc bài vừa và trả lời",
            "title": "(2) 貸し傘",
            "summary": "Một thị trấn mưa nhiều, đông khách du lịch có nhóm cho mượn ô miễn phí cho cả khách lẫn dân; hơn 4.500 chiếc đặt ở trạm xe buýt, siêu thị, công sở; trả ở giá ô nào cũng được. Nhóm mong mọi người dùng cẩn thận, trả đúng, thấy ô bỏ quên thì đem về giá.",
            "ids": ["e3-r-31", "e3-r-32", "e3-r-33"]
          },
          {
            "label": "問題6 · Trường văn",
            "rail": "問題6",
            "type": "long_passage",
            "instr": "Đọc bài dài và trả lời",
            "title": "",
            "summary": "Tài xế nghĩ chạy nhanh là phục vụ tốt, nhưng khảo sát cho thấy hơn 70% khách từng muốn xe chạy chậm. Công ty gắn nút trước ghế khách, bấm thì tài xế lái chậm và êm hơn. Khách thích, hình ảnh công ty tốt lên, lượt đặt tăng 15%, lại đỡ tốn xăng, tốt cho môi trường.",
            "ids": ["e3-r-34", "e3-r-35", "e3-r-36", "e3-r-37"]
          },
          {
            "label": "問題7 · Tìm thông tin",
            "rail": "問題7",
            "type": "info_retrieval",
            "instr": "Tìm thông tin trong poster vườn thú",
            "title": "",
            "summary": "A tham quan có hướng dẫn, mỗi ngày 10:30, 14:30, 16:00. B lớp động vật, chủ nhật 13:30–15:00, vào giữa chừng được. C xem bếp, thứ bảy 14:30. D lớp sinh vật sông: thứ ba, năm 15–16 giờ; thứ bảy 13–14 giờ; chủ nhật 11–12 giờ. Vườn thú đêm 17:30–21:00 (vào đến 19:30), thu vé như ban ngày; khách ban ngày phải ra lúc 17:00 rồi mua vé vào lại; cổng đông đóng 17:00, vào bằng cổng chính; nhà hàng vẫn mở.",
            "ids": ["e3-r-38", "e3-r-39"]
          }
        ]
      }
    ]
  }
];
