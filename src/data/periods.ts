import type { PeriodRecord } from '../types/library';

export const PERIODS: PeriodRecord[] = [
  {
    id: 'ch-01',
    chapterNumber: 1,
    romanNumeral: 'I',
    slug: 'tien-su-va-so-su',
    title: 'Tiền sử và Sơ sử trên lãnh thổ Việt Nam',
    shortTitle: 'Tiền sử & Sơ sử',
    timeframe: 'Khoảng 30.000 TCN – thế kỷ I TCN',
    startYear: -30000,
    endYear: -100,
    summary:
      'Giai đoạn hình thành cộng đồng cư dân cổ trên lãnh thổ Việt Nam, từ thời đại Đá cũ và Đá mới (Sơn Vi, Hòa Bình, Bắc Sơn) đến bước nhảy vọt luyện kim đồng – sắt với đỉnh cao là Văn hóa Đông Sơn ở miền Bắc, Sa Huỳnh ở miền Trung và Đồng Nai – Óc Eo sớm ở miền Nam.',
    historicalContext:
      'Trước khi xuất hiện văn tự và chính sử biên niên, lịch sử vùng đất Việt Nam được phục dựng chủ yếu qua địa tầng khảo cổ học, cổ nhân học, cổ thực vật học và ngôn ngữ học lịch sử. Quá trình thích ứng với hệ sinh thái thung lũng sông Hồng, dãy Trường Sơn và đồng bằng ven biển đã tạo nên nền nông nghiệp lúa nước, kỹ nghệ đúc đồng tinh xảo và sự phân hóa xã hội dẫn tới các thiết chế tiền nhà nước.',
    keyTopics: [
      'Cư dân thời đại Đá cũ & Đá mới: Văn hóa Sơn Vi, Văn hóa Hòa Bình và Văn hóa Bắc Sơn',
      'Tiến trình khai phá châu thổ và hình thành nông nghiệp lúa nước sơ kỳ',
      'Chuỗi tiến hóa Tiền Đông Sơn: Phùng Nguyên – Đồng Đậu – Gò Mun',
      'Đỉnh cao luyện kim Văn hóa Đông Sơn (trống đồng Ngọc Lũ, công cụ đồng và đồ sắt sơ kỳ)',
      'Đa trung tâm văn hóa cổ đại trên lãnh thổ Việt Nam: Đông Sơn (Bắc), Sa Huỳnh (Trung), Đồng Nai (Nam)',
    ],
    dynasties: [
      {
        id: 'dyn-tien-su',
        name: 'Các cộng đồng thị tộc – bộ lạc Tiền sử & Sơ sử',
        timeframe: 'Trước thế kỷ VII TCN',
        summary:
          'Chưa tồn tại triều đại quân chủ theo nghĩa chính sử; tổ chức xã hội chuyển dịch từ công xã thị tộc săn bắt – hái lượm sang các làng định cư nông nghiệp và liên minh bộ lạc sơ kỳ.',
        epistemicKind: 'hypothesis',
      },
    ],
    thematicOverview: [
      {
        domain: 'Khảo cổ & Tiền sử',
        summary:
          'Di tích hang động Hòa Bình – Bắc Sơn và hệ thống di chỉ ngoài trời Phùng Nguyên – Đông Sơn chứng minh tính liên tục bản địa hàng vạn năm của cư dân cổ.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Bước chuyển từ săn bắt – hái lượm sang trồng lúa nước, thuần dưỡng gia súc, chế tác gốm bàn xoay và đúc hợp kim đồng – thiếc – chì; xuất hiện mạng lưới trao đổi ven biển và nội địa.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Tín ngưỡng phồn thực, thờ thần mặt trời và nghi lễ nông nghiệp phản ánh đậm nét trên hoa văn trống đồng Đông Sơn, nhà sàn mái cong và phong tục mai táng (mộ thuyền, mộ chum Sa Huỳnh).',
      },
      {
        domain: 'Xã hội & Pháp luật',
        summary:
          'Các khu mộ táng Đông Sơn cho thấy sự phân hóa giàu – nghèo rõ rệt giữa tầng lớp thủ lĩnh quân sự – nghi lễ, thợ thủ công chuyên nghiệp và nông dân công xã.',
      },
    ],
    epistemicWarning:
      'Chương này được phục dựng chủ yếu từ bằng chứng khảo cổ học (địa tầng, hiện vật, niên đại C14). Do không có văn bản chữ viết đương thời, nhiều cấu trúc xã hội, ngôn ngữ và niên đại chi tiết mang tính giả thuyết khoa học đang tiếp tục được hiệu chỉnh qua các đợt khai quật mới.',
    verificationStatus: 'archaeological_hypothesis',
    primarySourceIds: ['src-khaoco-dongson', 'src-baotang-lsqg', 'src-viensuhoc-lsvn'],
  },
  {
    id: 'ch-02',
    chapterNumber: 2,
    romanNumeral: 'II',
    slug: 'van-lang-au-lac',
    title: 'Thời đại Văn Lang – Âu Lạc và buổi đầu dựng nước',
    shortTitle: 'Văn Lang – Âu Lạc',
    timeframe: 'Khoảng thế kỷ VII TCN – 179 TCN (ước định học thuật)',
    startYear: -700,
    endYear: -179,
    summary:
      'Giai đoạn chuyển giao từ liên minh bộ lạc sang hình thái nhà nước sơ khai đầu tiên ở lưu vực sông Hồng với Văn Lang của các vua Hùng và Âu Lạc của An Dương Vương gắn liền trung tâm quân sự – chính trị Cổ Loa.',
    historicalContext:
      'Vào thiên niên kỷ I TCN, nhu cầu trị thủy hệ thống sông Hồng – sông Mã, bảo vệ mùa màng lúa nước và ứng phó với sức ép bành trướng từ phương Bắc (đặc biệt sau khi nhà Tần thống nhất Trung Hoa năm 221 TCN) đã thúc đẩy sự liên kết của các bộ lạc Lạc Việt và Âu Việt. Đây là giai đoạn giao thoa đặc biệt giữa ký ức truyền thuyết dân gian và tầng văn hóa Đông Sơn muộn trong khảo cổ học.',
    keyTopics: [
      'Phân biệt cốt lõi lịch sử – khảo cổ với lớp phủ truyền thuyết Lạc Long Quân – Âu Cơ và 18 đời Hùng Vương',
      'Tổ chức xã hội Văn Lang: Vua Hùng, Lạc hầu, Lạc tướng, Bồ chính và công xã nông thôn',
      'Sự hình thành nước Âu Lạc và vai trò của Thục Phán – An Dương Vương',
      'Kỹ thuật quân sự và quy hoạch Thành Cổ Loa (3 vòng thành đất, hào nước, lò đúc mũi tên đồng)',
      'Cuộc kháng chiến chống Tần và biến cố Triệu Đà sáp nhập Âu Lạc vào Nam Việt',
    ],
    dynasties: [
      {
        id: 'dyn-hong-bang',
        name: 'Nhà nước Văn Lang (Thời đại các Vua Hùng)',
        timeframe: 'Khoảng thế kỷ VII – III TCN (chính sử ghi truyền thuyết từ 2879 TCN)',
        capital: 'Phong Châu (vùng Phú Thọ ngày nay theo truyền thống)',
        founder: 'Hùng Vương (danh xưng thế tập theo truyền thuyết)',
        summary:
          'Hình thái nhà nước sơ khai / liên minh siêu bộ lạc gắn với đỉnh cao văn hóa Đông Sơn; con số 18 đời và niên đại 2879 TCN thuộc hệ thống truyền thuyết và dã sử chép muộn.',
        epistemicKind: 'legend',
      },
      {
        id: 'dyn-au-lac',
        name: 'Nhà nước Âu Lạc (Thục Phán – An Dương Vương)',
        timeframe: 'Khoảng nửa cuối thế kỷ III TCN – 179 TCN (hoặc khoảng 208–179 TCN theo nhiều giả thuyết)',
        capital: 'Cổ Loa (Đông Anh, Hà Nội)',
        founder: 'Thục Phán (An Dương Vương)',
        summary:
          'Sự hợp nhất giữa khối Âu Việt và Lạc Việt với trung tâm quyền lực kiên cố tại Thành Cổ Loa — nơi khảo cổ học đã xác nhận quy mô công trình đất đắp đồ sộ và kỹ nghệ vũ khí đồng tinh xảo.',
        epistemicKind: 'hypothesis',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Bước quá độ từ chế độ thủ lĩnh bộ lạc sang bộ máy nhà nước sơ khai có phân cấp trung ương – địa phương (Lạc hầu, Lạc tướng) nhưng vẫn dựa chặt vào cấu trúc công xã nông thôn.',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Thành Cổ Loa thể hiện tư duy kết hợp thủy – bộ và công trình phòng thủ quy mô lớn bậc nhất Đông Nam Á cổ đại, cùng kho hàng vạn mũi tên đồng ba cạnh phát hiện ở Cầu Vực.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Nông nghiệp dùng lưỡi cày đồng, khai thác đê điều sơ khai và thủ công nghiệp luyện kim đồng – sắt phát triển mạnh ở lưu vực sông Hồng và sông Mã.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Hình thành tâm thức cội nguồn cộng đồng, tục ăn trầu, nhuộm răng, xăm mình và hệ thống tín ngưỡng thờ tổ tiên – thần tự nhiên lưu truyền suốt hàng thiên niên kỷ.',
      },
    ],
    epistemicWarning:
      'Cảnh báo phương pháp sử học: Thời đại Văn Lang – Âu Lạc nằm ở ranh giới giữa truyền thuyết và lịch sử thành văn. Các chi tiết như "năm 2879 TCN", "Lạc Long Quân – Âu Cơ", "nỏ thần Kim Quy" hay "đúng 18 đời Hùng Vương" là di sản truyền thuyết dân gian và thư tịch biên soạn muộn (thế kỷ XIV–XV), KHÔNG phải niên biểu đã kiểm chứng. Thư viện tách bạch rõ các lớp dữ kiện này với bằng chứng khảo cổ tại Cổ Loa và Đông Sơn.',
    verificationStatus: 'legend_and_tradition',
    primarySourceIds: ['src-nxukhxh-vanlang', 'src-khaoco-dongson', 'src-dvsktt', 'src-baotang-lsqg'],
  },
  {
    id: 'ch-03',
    chapterNumber: 3,
    romanNumeral: 'III',
    slug: 'thoi-ky-bac-thuoc',
    title: 'Thời kỳ Bắc thuộc và cuộc đấu tranh giành độc lập',
    shortTitle: 'Thời kỳ Bắc thuộc',
    timeframe: '179 TCN – 938',
    startYear: -179,
    endYear: 938,
    summary:
      'Hơn một thiên niên kỷ dưới ách đô hộ của các đế chế phương Bắc (Triệu, Hán, Ngô, Tấn, Nam – Bắc triều, Tùy, Đường) song hành cùng sức sống bền bỉ của văn hóa bản địa và chuỗi khởi nghĩa liên tục dẫn tới bước ngoặt tự chủ thế kỷ X.',
    historicalContext:
      'Sau khi Âu Lạc rơi vào tay Triệu Đà (nhà Nam Việt) rồi nhà Hán thiết lập bộ máy quận huyện (Giao Chỉ, Cửu Chân, Nhật Nam), các triều đại phương Bắc áp dụng chính sách cống nạp nặng nề, khai thác tài nguyên và đồng hóa văn hóa – thể chế. Tuy nhiên, cấu trúc làng xã cổ truyền và tầng lớp hào trưởng bản địa vẫn giữ vững tiếng nói, phong tục và khát vọng tự chủ, đồng thời tiếp biến chọn lọc các yếu tố Hán học, Phật giáo và kỹ thuật mới.',
    keyTopics: [
      'Cơ chế cai trị quận huyện qua các thời Hán, Lục triều, Tùy, Đường và chính sách đồng hóa',
      'Khởi nghĩa Hai Bà Trưng (40–43) và cuộc đàn áp của Mã Viện',
      'Khởi nghĩa Bà Triệu (248) cùng sự trỗi dậy của hào trưởng địa phương',
      'Lý Bí và Nhà nước Vạn Xuân (544–602) — mô hình tự chủ quy mô quốc gia đầu tiên thời Bắc thuộc',
      'Khởi nghĩa Mai Thúc Loan, Phùng Hưng và tiến trình giành quyền tự chủ của họ Khúc (905), Dương Đình Nghệ (931)',
      'Chiến thắng Bạch Đằng năm 938 của Ngô Quyền chấm dứt thời kỳ Bắc thuộc',
    ],
    dynasties: [
      {
        id: 'dyn-trung-vuong',
        name: 'Chính quyền Trưng Vương',
        timeframe: '40 – 43',
        capital: 'Mê Linh',
        founder: 'Trưng Trắc & Trưng Nhị',
        summary:
          'Cuộc khởi nghĩa quy mô lớn nhất thời Đông Hán, đánh đổ chính quyền Thái thú Tô Định và khôi phục quyền tự chủ ngắn ngủi nhưng mang ý nghĩa biểu tượng sâu sắc.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-tien-ly',
        name: 'Nhà Tiền Lý (Nước Vạn Xuân)',
        timeframe: '544 – 602',
        capital: 'Vùng cửa sông Tô Lịch (Long Biên / Hà Nội)',
        founder: 'Lý Bí (Lý Nam Đế)',
        summary:
          'Lần đầu tiên xưng Hoàng đế, đặt quốc hiệu Vạn Xuân, niên hiệu Thiên Đức và tổ chức triều đình văn – võ độc lập chống nhà Lương và nhà Tùy.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-tu-chu-ho-khuc',
        name: 'Thời kỳ Tự chủ (Họ Khúc & Họ Dương)',
        timeframe: '905 – 938',
        capital: 'Đại La',
        founder: 'Khúc Thừa Dụ',
        summary:
          'Tận dụng sự suy tàn của nhà Đường, họ Khúc dựng quyền tự chủ với danh nghĩa Tiết độ sứ Tĩnh Hải quân, tiến hành cải cách hành chính và đặt nền móng cho độc lập hoàn toàn.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Quá trình giằng co giữa hệ thống quận – huyện – phủ Đô hộ phương Bắc với chính quyền tự trị cấp làng xã và các chính quyền khởi nghĩa bản địa.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Kỹ thuật đắp đê, thủy lợi, đồ sắt và thương mại hàng hải qua Giao Châu phát triển; song phần lớn thặng dư bị bóc lột qua cống phẩm và tô thuế ngoại bang.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Phật giáo du nhập trực tiếp từ Ấn Độ và Trung Hoa (trung tâm Luy Lâu), cùng Nho giáo và Đạo giáo tạo nên quá trình giao lưu – Việt hóa sâu sắc mà không đánh mất tiếng Việt.',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Kinh nghiệm chiến tranh du kích, căn cứ đầm lầy (Dạ Trạch) và đặc biệt nghệ thuật thủy chiến lợi dụng thủy triều sông Bạch Đằng năm 938.',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
  },
  {
    id: 'ch-04',
    chapterNumber: 4,
    romanNumeral: 'IV',
    slug: 'ngo-dinh-tien-le',
    title: 'Buổi đầu độc lập: Ngô – Đinh – Tiền Lê',
    shortTitle: 'Ngô – Đinh – Tiền Lê',
    timeframe: '938 – 1009',
    startYear: 938,
    endYear: 1009,
    summary:
      'Giai đoạn bản lề xây dựng nền móng nhà nước quân chủ độc lập sau hơn 1.000 năm Bắc thuộc, vượt qua khủng hoảng cát cứ "Loạn 12 sứ quân", đặt quốc hiệu Đại Cồ Việt và đánh bại cuộc xâm lược đầu tiên của nhà Tống.',
    historicalContext:
      'Thắng lợi Bạch Đằng năm 938 mở ra kỷ nguyên độc lập lâu dài, nhưng nhà nước non trẻ lập tức đối diện hai thách thức sống còn: xu hướng phân quyền cát cứ của các thế lực hào trưởng địa phương ở bên trong và nguy cơ tái chinh phục từ nhà Tống vừa thống nhất Trung Hoa ở phương Bắc. Ba triều đại Ngô, Đinh và Tiền Lê đã giải quyết bài toán thống nhất lãnh thổ, xác lập thể chế hoàng đế ngang hàng phương Bắc và bảo vệ vững chắc chủ quyền quốc gia.',
    keyTopics: [
      'Nhà Ngô (939–965) định đô Cổ Loa và cuộc khủng hoảng hậu Ngô Quyền',
      'Loạn 12 sứ quân và sự nghiệp dẹp loạn thống nhất đất nước của Đinh Bộ Lĩnh',
      'Nhà Đinh (968–980): Quốc hiệu Đại Cồ Việt, kinh đô Hoa Lư, niên hiệu Thái Bình và đúc tiền Thái Bình hưng bảo',
      'Nhà Tiền Lê (980–1009) và chiến thắng chống Tống năm 981 của Lê Hoàn',
      'Chính sách ngoại giao "trong xưng đế, ngoài nhận phong" và củng cố biên cương phía Nam',
    ],
    dynasties: [
      {
        id: 'dyn-ngo',
        name: 'Nhà Ngô',
        timeframe: '939 – 965',
        capital: 'Cổ Loa',
        founder: 'Ngô Quyền',
        summary:
          'Bãi bỏ chức Tiết độ sứ của phương Bắc, xưng Vương và định đô Cổ Loa để nối tiếp mạch truyền thống Âu Lạc, nhưng sớm lâm vào nội loạn sau khi Ngô Quyền mất.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-dinh',
        name: 'Nhà Đinh',
        timeframe: '968 – 980',
        capital: 'Hoa Lư (Ninh Bình)',
        founder: 'Đinh Bộ Lĩnh (Đinh Tiên Hoàng)',
        summary:
          'Chấm dứt cát cứ 12 sứ quân, xưng Hoàng đế, đặt quốc hiệu Đại Cồ Việt, đúc đồng tiền riêng đầu tiên của Việt Nam và tổ chức quân đội theo chế độ thập đạo.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-tien-le',
        name: 'Nhà Tiền Lê',
        timeframe: '980 – 1009',
        capital: 'Hoa Lư (Ninh Bình)',
        founder: 'Lê Hoàn (Lê Đại Hành)',
        summary:
          'Tổ chức kháng chiến chống Tống thắng lợi năm 981, mở rộng khai khẩn nông nghiệp (lễ Tịch điền), đào kênh và xây dựng nền ngoại giao mềm dẻo nhưng kiên quyết.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Xác lập thể chế quân chủ trung ương tập quyền sơ kỳ tại kinh đô núi đá hiểm trở Hoa Lư, đặt nền cho truyền thống tự tôn quốc gia "Nam quốc sơn hà".',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Tổ chức quân đội thường trực (Thập đạo quân) gắn với chính sách "ngụ binh ư nông" sơ khai; thắng lợi năm 981 buộc nhà Tống thừa nhận thực tế độc lập của Đại Cồ Việt.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Phát hành tiền tệ đồng Thái Bình hưng bảo và Thiên Phúc trấn bảo, khuyến khích nông nghiệp qua nghi lễ cày Tịch điền và đào hệ thống sông kênh vận tải.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Phật giáo giữ vị thế trọng yếu trong triều đình (các thiền sư Khuông Việt, Pháp Thuận tham gia cố vấn chính sự và ngoại giao); chữ Hán tiếp tục được dùng làm văn tự hành chính.',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
  },
  {
    id: 'ch-05',
    chapterNumber: 5,
    romanNumeral: 'V',
    slug: 'thoi-ly-tran',
    title: 'Kỷ nguyên Đại Việt thịnh trị: Thời Lý – Trần',
    shortTitle: 'Thời Lý – Trần',
    timeframe: '1009 – 1400',
    startYear: 1009,
    endYear: 1400,
    summary:
      'Gần bốn thế kỷ phát triển rực rỡ của quốc gia Đại Việt với trung tâm Thăng Long: hoàn thiện nhà nước pháp quyền sơ kỳ, phát triển văn hóa Phật – Nho – Đạo dung hòa, và lập nên những chiến công hiển hách trước nhà Tống và đế chế Nguyên – Mông.',
    historicalContext:
      'Khi địa thế Hoa Lư trở nên chật hẹp đối với yêu cầu phát triển kinh tế và quản trị quốc gia thống nhất, Chiếu dời đô năm 1010 của Lý Công Uẩn đưa trung tâm đất nước về Thăng Long đã mở ra một kỷ nguyên kiến thiết dài lâu. Dưới hai triều Lý và Trần, Đại Việt vươn lên thành một cường quốc ổn định trong khu vực, có bộ máy hành chính quy củ, luật pháp thành văn, giáo dục khoa cử sơ khai và sức mạnh cố kết toàn dân vượt qua các cuộc xâm lược quy mô lớn nhất thời trung đại.',
    keyTopics: [
      'Chiếu dời đô Thăng Long (1010), quốc hiệu Đại Việt (1054) và bộ luật Hình thư thời Lý',
      'Kháng chiến chống Tống (1075–1077): chiến lược "Tiên phát chế nhân" và phòng tuyến Như Nguyệt của Lý Thường Kiệt',
      'Chuyển giao quyền lực sang nhà Trần (1225–1226) và thể chế Thái thượng hoàng',
      'Ba lần kháng chiến chống quân Nguyên – Mông (1258, 1285, 1288): Hội nghị Bình Than, Diên Hồng và Bạch Đằng 1288',
      'Văn hóa – tư tưởng Lý – Trần: Thiền phái Trúc Lâm Yên Tử, Quốc Tử Giám, Văn Miếu, Quốc sử viện và Đại Việt sử ký',
    ],
    dynasties: [
      {
        id: 'dyn-ly',
        name: 'Nhà Lý',
        timeframe: '1009 – 1225',
        capital: 'Thăng Long (Hà Nội)',
        founder: 'Lý Công Uẩn (Lý Thái Tổ)',
        summary:
          'Khai mở kinh đô Thăng Long, ban hành Hình thư (1042), dựng Văn Miếu (1070), mở khoa thi đầu tiên (1075) và đánh thắng nhà Tống trên phòng tuyến sông Như Nguyệt.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-tran',
        name: 'Nhà Trần',
        timeframe: '1225 – 1400',
        capital: 'Thăng Long (Hà Nội)',
        founder: 'Trần Cảnh (Trần Thái Tông)',
        summary:
          'Xây dựng khối đoàn kết vương hầu – quân dân ("Hào khí Đông A"), ba lần đánh bại đế quốc Nguyên – Mông, đặt Quốc sử viện và sáng lập Thiền phái Trúc Lâm mang bản sắc Việt.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Nhà nước quân chủ quý tộc thân dân, củng cố hệ thống lộ – phủ – châu – xã, lập Quốc sử viện và dần mở rộng tuyển dụng quan lại bằng khoa cử bên cạnh chế độ tôn thất.',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Chính sách "Ngụ binh ư nông", nghệ thuật chiến tranh nhân dân ("vườn không nhà trống"), phản công chiến lược (Đông Bộ Đầu, Chương Dương, Hàm Tử, Bạch Đằng 1288) và tư tưởng "khoan thư sức dân" của Trần Quốc Tuấn.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Đắp đê Đỉnh Nhĩ bảo vệ nông nghiệp châu thổ, phát triển gốm men ngọc – men nâu, dệt lụa và mở thương cảng Vân Đồn (từ 1149) giao thương với khu vực Đông Á – Đông Nam Á.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Chính sách "Tam giáo đồng nguyên" (Phật – Nho – Đạo hài hòa); đỉnh cao là Thiền phái Trúc Lâm của Phật hoàng Trần Nhân Tông, sự ra đời của chữ Nôm và văn học yêu nước Hán – Nôm.',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg', 'src-tapchi-ncls'],
  },
  {
    id: 'ch-06',
    chapterNumber: 6,
    romanNumeral: 'VI',
    slug: 'nha-ho-minh-thuoc-khoi-nghia-lam-son',
    title: 'Nhà Hồ, Thời kỳ Minh thuộc và Khởi nghĩa Lam Sơn',
    shortTitle: 'Nhà Hồ – Minh thuộc – Lam Sơn',
    timeframe: '1400 – 1428',
    startYear: 1400,
    endYear: 1428,
    summary:
      'Giai đoạn biến động dữ dội cuối thế kỷ XIV – đầu thế kỷ XV: cuộc cải cách táo bạo nhưng thất bại của nhà Hồ, 20 năm đô hộ và hủy diệt văn hóa khốc liệt của nhà Minh, và cuộc chiến tranh giải phóng dân tộc Lam Sơn (1418–1427) kết thúc bằng Bình Ngô đại cáo.',
    historicalContext:
      'Cuối thời Trần, khủng hoảng ruộng đất, nạn mất mùa, mâu thuẫn xã hội và chiến tranh biên giới với Chăm Pa làm suy kiệt vương triều. Hồ Quý Ly lên ngôi lập nhà Hồ, tiến hành hàng loạt cải cách sâu rộng về tài chính, ruộng đất và giáo dục nhưng không kịp quy tụ lòng dân trước cuộc xâm lược quy mô lớn của nhà Minh (1406–1407). Hai thập niên Minh thuộc chứng kiến chính sách đồng hóa và vơ vét tàn bạo, dẫn đến phong trào khởi nghĩa liên tiếp mà đỉnh cao là cuộc khởi nghĩa Lam Sơn do Lê Lợi và Nguyễn Trãi lãnh đạo.',
    keyTopics: [
      'Khủng hoảng cuối Trần và các cải cách của Hồ Quý Ly (tiền giấy Thông bảo hội sao, hạn điền, hạn nô, chữ Nôm, Thành nhà Hồ)',
      'Cuộc kháng chiến chống Minh thất bại (1406–1407) và bài học "lòng dân"',
      'Chính sách cai trị, bóc lột và phá hủy – tịch thu thư tịch Đại Việt thời Minh thuộc (1407–1427)',
      'Khởi nghĩa Lam Sơn (1418–1427): Chí Linh, tiến quân Nghệ An, chiến thắng Tốt Động – Chúc Động và Chi Lăng – Xương Giang',
      'Hội thề Đông Quan, Bình Ngô đại cáo (1428) và tư tưởng nhân nghĩa – độc lập của Nguyễn Trãi',
    ],
    dynasties: [
      {
        id: 'dyn-ho',
        name: 'Nhà Hồ (Quốc hiệu Đại Ngu)',
        timeframe: '1400 – 1407',
        capital: 'Tây Đô (Thanh Hóa)',
        founder: 'Hồ Quý Ly',
        summary:
          'Triều đại cải cách quyết liệt bậc nhất lịch sử trung đại Việt Nam, nhưng mất chỗ dựa nhân tâm và thất bại nhanh chóng trước quân Minh.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-hau-tran',
        name: 'Nhà Hậu Trần (Kháng chiến chống Minh)',
        timeframe: '1407 – 1413',
        capital: 'Căn cứ Nghệ An – Hóa Châu',
        founder: 'Trần Ngỗi (Giản Định Đế) & Trần Quý Khoáng (Trùng Quang Đế)',
        summary:
          'Phong trào khôi phục Đại Việt ngay sau khi nhà Hồ sụp đổ, lập chiến thắng Bô Cô (1408) nhưng thất bại do nội bộ chia rẽ và chênh lệch lực lượng.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Cải cách nhà Hồ chuyển trọng tâm sang nhà nước tập quyền kiểm soát kinh tế mạnh; sau Minh thuộc, khởi nghĩa Lam Sơn tái lập quốc gia Đại Việt trên nền tảng chính danh mới.',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Khởi nghĩa Lam Sơn nâng nghệ thuật chiến tranh giải phóng lên tầm cao mới: kết hợp căn cứ địa vùng núi, đánh vận động tiêu diệt viện binh (Chi Lăng – Xương Giang) và "tâm công" ngoại giao mở lối thoát danh dự cho quân Minh.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Nhà Hồ phát hành tiền giấy đầu tiên trong lịch sử Việt Nam và giới hạn điền trang quý tộc; thời Minh thuộc kinh tế bị vơ vét kiệt quệ qua chế độ khai thác mỏ và cống nạp.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Thời Minh thuộc gây tổn thất không thể bù đắp cho kho tàng thư tịch Lý – Trần; song tư tưởng độc lập và văn hiến Đại Việt được khẳng định hùng hồn trong Bình Ngô đại cáo (1428).',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-binhngo-daicao', 'src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
  },
  {
    id: 'ch-07',
    chapterNumber: 7,
    romanNumeral: 'VII',
    slug: 'le-so-mac-trinh-nguyen',
    title: 'Lê Sơ, Nhà Mạc, Cục diện Trịnh – Nguyễn và Tiến trình Phương Nam',
    shortTitle: 'Lê Sơ – Mạc – Trịnh – Nguyễn',
    timeframe: '1428 – 1771',
    startYear: 1428,
    endYear: 1771,
    summary:
      'Hơn ba thế kỷ chứng kiến đỉnh cao của nhà nước quân chủ Nho giáo thời Lê Thánh Tông cùng Bộ luật Hồng Đức, tiếp nối bằng sự phân liệt Nam – Bắc triều, Trịnh – Nguyễn phân tranh (Đàng Ngoài – Đàng Trong), sự phát triển kinh tế hàng hóa và tiến trình mở mang lãnh thổ về phương Nam.',
    historicalContext:
      'Sau thắng lợi Lam Sơn, triều Lê sơ xây dựng mô hình nhà nước quân chủ quan liêu tập quyền cao độ, đạt cực thịnh dưới thời Lê Thánh Tông (1460–1497). Khi triều Lê suy yếu đầu thế kỷ XVI, Mạc Đăng Dung lập nhà Mạc, mở ra giai đoạn nội chiến kéo dài: Nam – Bắc triều (1533–1592) rồi Trịnh – Nguyễn phân tranh (1627–1672) chia cắt đất nước tại sông Gianh. Trong bối cảnh phân quyền đó, cả Đàng Ngoài và Đàng Trong lại chứng kiến bước phát triển đáng kể của đô thị thương cảng (Thăng Long, Phố Hiến, Hội An), chữ Quốc ngữ sơ khai và công cuộc khai phá vùng đất Nam Bộ.',
    keyTopics: [
      'Thịnh trị Lê Sơ và cải cách hành chính – giáo dục thời Lê Thánh Tông (1460–1497)',
      'Quốc triều hình luật (Bộ luật Hồng Đức) — di sản pháp chế trung đại Việt Nam',
      'Nhà Mạc (1527–1592) và cục diện Nam – Bắc triều trong nhận thức sử học hiện đại',
      'Trịnh – Nguyễn phân tranh (Đàng Ngoài – Đàng Trong) và hệ thống Lũy Thầy',
      'Tiến trình mở mang phương Nam của các chúa Nguyễn và quá trình định hình vùng đất Nam Bộ',
      'Kinh tế hàng hóa thế kỷ XVII–XVIII: Phố Hiến, Hội An, giao thương phương Tây và sự hình thành chữ Quốc ngữ',
    ],
    dynasties: [
      {
        id: 'dyn-le-so',
        name: 'Nhà Lê sơ',
        timeframe: '1428 – 1527',
        capital: 'Đông Kinh (Thăng Long)',
        founder: 'Lê Lợi (Lê Thái Tổ)',
        summary:
          'Hoàn thiện mô hình nhà nước tập quyền Nho giáo, ban hành Bộ luật Hồng Đức, vẽ Bản đồ Hồng Đức, trọng dụng khoa cử và mở rộng cương vực phía Nam.',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-mac',
        name: 'Nhà Mạc',
        timeframe: '1527 – 1592 (cát cứ Cao Bằng đến 1677)',
        capital: 'Đông Kinh (Thăng Long) & Dương Kinh',
        founder: 'Mạc Đăng Dung (Mạc Thái Tổ)',
        summary:
          'Triều đại có chính sách cởi mở về thương mại, thủ công nghiệp và khoa cử; từng bị chính sử thời Lê – Nguyễn xem là "ngụy triều" nhưng ngày nay được sử học đánh giá khách quan hơn.',
        epistemicKind: 'debate',
      },
      {
        id: 'dyn-le-trung-hung-trinh-nguyen',
        name: 'Nhà Lê trung hưng — Chúa Trịnh (Đàng Ngoài) & Chúa Nguyễn (Đàng Trong)',
        timeframe: '1533 – 1789 (phân tranh trực tiếp 1627 – 1672)',
        capital: 'Đông Kinh (Đàng Ngoài) & Phú Xuân (Đàng Trong)',
        founder: 'Lê Duy Ninh / Trịnh Kiểm (Đàng Ngoài); Nguyễn Hoàng (Đàng Trong)',
        summary:
          'Cục diện "vua Lê – chúa Trịnh" ở Bắc Hà và chính quyền các chúa Nguyễn ở Đàng Trong, song song với cuộc khai phá vùng đất từ Thuận Quảng vào tận đồng bằng sông Cửu Long.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Từ mô hình tập quyền chặt chẽ Lục Bộ – 13 đạo thừa tuyên thời Lê Thánh Tông chuyển sang cấu trúc lưỡng đầu đặc thù (vua Lê – chúa Trịnh) và chính quyền quân – dân năng động ở Đàng Trong.',
      },
      {
        domain: 'Xã hội & Pháp luật',
        summary:
          'Bộ luật Hồng Đức thiết lập chuẩn mực pháp lý tiến bộ về quyền tài sản phụ nữ và kỷ cương quan trường; thế kỷ XVIII khủng hoảng điền địa làm bùng nổ hàng loạt khởi nghĩa nông dân Đàng Ngoài.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Chế độ quân điền thời Lê sơ ổn định tiểu nông; thế kỷ XVII chứng kiến sự hưng thịnh của ngoại thương tại Hội An, Phố Hiến với thương nhân Nhật Bản, Trung Hoa, Hà Lan, Bồ Đào Nha.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Nho giáo chiếm địa vị độc tôn thời Lê sơ nhưng suy yếu thế kỷ XVII–XVIII, nhường chỗ cho sự hồi sinh Phật giáo, văn học chữ Nôm và sự du nhập Công giáo cùng quá trình Latinh hóa tiếng Việt (chữ Quốc ngữ).',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-hongduc-quocluat', 'src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
  },
  {
    id: 'ch-08',
    chapterNumber: 8,
    romanNumeral: 'VIII',
    slug: 'tay-son-va-nha-nguyen',
    title: 'Phong trào Tây Sơn và Vương triều Nguyễn thế kỷ XIX',
    shortTitle: 'Tây Sơn & Nhà Nguyễn',
    timeframe: '1771 – 1858',
    startYear: 1771,
    endYear: 1858,
    summary:
      'Bước ngoặt xóa bỏ ranh giới chia cắt Đàng Ngoài – Đàng Trong của phong trào nông dân Tây Sơn với chiến công Rạch Gầm – Xoài Mút và Ngọc Hồi – Đống Đa, tiếp nối bằng sự thành lập vương triều Nguyễn (1802) hoàn tất thống nhất lãnh thổ từ Mục Nam Quan đến mũi Cà Mau và đối diện thách thức bành trướng của chủ nghĩa thực dân phương Tây.',
    historicalContext:
      'Sự mục nát của chính quyền Trương Phúc Loan ở Đàng Trong và tập đoàn Trịnh – Lê ở Đàng Ngoài đã dẫn tới sự bùng nổ của phong trào Tây Sơn (1771). Trong ba thập kỷ ngắn ngủi, Tây Sơn đánh đổ cả hai tập đoàn phong kiến cũ và đánh tan quân xâm lược Xiêm (1785), Thanh (1789), nhưng suy yếu nhanh chóng sau khi Quang Trung đột ngột qua đời (1792). Năm 1802, Nguyễn Ánh đánh bại Tây Sơn, lập nên triều Nguyễn với quốc hiệu Việt Nam (1804) rồi Đại Nam (1838), củng cố bộ máy hành chính tập quyền cao độ nhưng dần bộc lộ hạn chế trong ứng phó với làn sóng công nghiệp hóa và thực dân phương Tây.',
    keyTopics: [
      'Khởi nghĩa Tây Sơn (1771) và tiến trình xóa bỏ chia cắt Đàng Trong – Đàng Ngoài',
      'Chiến thắng Rạch Gầm – Xoài Mút (1785) và đại thắng Ngọc Hồi – Đống Đa (Kỷ Dậu 1789)',
      'Chính sách cải cách ngắn ngủi của Quang Trung (Chiếu khuyến nông, đề cao chữ Nôm, cải cách giáo dục)',
      'Nguyễn Ánh lập nhà Nguyễn (1802), định đô Huế và xác lập quốc hiệu Việt Nam (1804)',
      'Cải cách hành chính Minh Mạng (chia 30 tỉnh và phủ Thừa Thiên), Châu bản – Mộc bản và thực thi chủ quyền Hoàng Sa – Trường Sa',
      'Chính sách ngoại thương, tôn giáo và những tranh luận sử học về "bế quan tỏa cảng" trước năm 1858',
    ],
    dynasties: [
      {
        id: 'dyn-tay-son',
        name: 'Triều đại Tây Sơn',
        timeframe: '1778 – 1802',
        capital: 'Quy Nhơn (Hoàng đế Thái Đức) & Phú Xuân (Hoàng đế Quang Trung)',
        founder: 'Nguyễn Nhạc, Nguyễn Huệ (Quang Trung), Nguyễn Lữ',
        summary:
          'Phong trào nông dân phát triển thành triều đại đặt nền móng tái thống nhất đất nước và lập hai chiến công lừng lẫy chống Xiêm (1785) và chống Thanh (1789).',
        epistemicKind: 'fact',
      },
      {
        id: 'dyn-nguyen-doc-lap',
        name: 'Nhà Nguyễn (Giai đoạn độc lập)',
        timeframe: '1802 – 1858 (tồn tại danh nghĩa đến 1945)',
        capital: 'Phú Xuân (Huế)',
        founder: 'Nguyễn Phúc Ánh (Gia Long)',
        summary:
          'Hoàn thiện thống nhất lãnh thổ hành chính trên quy mô hiện đại, biên soạn nhiều bộ sử – địa chí đồ sộ và thực thi quản lý nhà nước đối với biên giới – hải đảo, nhưng không vượt qua được cuộc xâm lược của Pháp.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Quá trình thống nhất đất nước sau hơn hai thế kỷ phân liệt, hoàn thiện mô hình tỉnh – phủ – huyện – tổng – xã (cải cách Minh Mạng 1831–1832) và hệ thống văn thư Châu bản quy củ.',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Nghệ thuật hành quân thần tốc đánh tiêu diệt của Quang Trung; dưới triều Nguyễn, xây dựng hệ thống thành trì kiểu Vauban và tổ chức đội Hoàng Sa – Bắc Hải đo đạc, cắm mốc hải đảo.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Nhà Nguyễn mở rộng khai hoang (Nguyễn Công Trứ lập Kim Sơn, Tiền Hải) và đào kênh Vĩnh Tế; song chính sách kiểm soát chặt ngoại thương tư nhân làm chậm quá trình tiếp nhận công nghệ công nghiệp mới.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Giai đoạn hoàng kim của văn học chữ Nôm (Truyện Kiều của Nguyễn Du, thơ Hồ Xuân Hương), kiến trúc Cố đô Huế, Nhã nhạc cung đình và kho tàng Mộc bản – sử học Quốc sử quán.',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-chauban-nguyen', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
  },
  {
    id: 'ch-09',
    chapterNumber: 9,
    romanNumeral: 'IX',
    slug: 'thoi-phap-thuoc',
    title: 'Thời Pháp thuộc và Các phong trào yêu nước',
    shortTitle: 'Thời Pháp thuộc (1858–1945)',
    timeframe: '1858 – 1945',
    startYear: 1858,
    endYear: 1945,
    summary:
      'Gần chín thập kỷ mất độc lập dưới chế độ thực dân Pháp: từ tiếng súng Đà Nẵng 1858 và Hòa ước Patenôtre 1884, hai cuộc khai thác thuộc địa làm biến đổi sâu sắc cơ cấu kinh tế – xã hội, đến hành trình tìm đường cứu nước từ Cần Vương, Đông Du, Duy Tân tới sự ra đời của Đảng Cộng sản Việt Nam (1930) và thắng lợi của Cách mạng tháng Tám 1945.',
    historicalContext:
      'Cuộc xâm lược của liên quân Pháp – Tây Ban Nha năm 1858 mở đầu tiến trình thuộc địa hóa kéo dài 26 năm, kết thúc bằng việc chia Việt Nam thành ba kỳ với chế độ chính trị khác nhau (Nam Kỳ thuộc địa, Trung Kỳ và Bắc Kỳ bảo hộ) trong Liên bang Đông Dương. Bên cạnh hệ thống bóc lột thuế khóa, đồn điền và hầm mỏ, sự tiếp xúc cưỡng bức với phương Tây đã làm nảy sinh tầng lớp công nhân, tư sản, tiểu tư sản trí thức, báo chí chữ Quốc ngữ và văn học hiện đại, tạo tiền đề tư tưởng – xã hội cho phong trào giải phóng dân tộc thế kỷ XX.',
    keyTopics: [
      'Quá trình Pháp xâm lược Việt Nam (1858–1884) qua các Hòa ước Nhâm Tuất (1862), Giáp Tuất (1874), Harmand (1883) và Patenôtre (1884)',
      'Cơ cấu Liên bang Đông Dương, chính sách "chia để trị" ba kỳ và hai cuộc khai thác thuộc địa',
      'Phong trào Cần Vương (1885–1896) và khởi nghĩa nông dân Yên Thế của Hoàng Hoa Thám',
      'Khuynh hướng cứu nước đầu thế kỷ XX: Phan Bội Châu (Đông Du), Phan Châu Trinh (Duy Tân), Đông Kinh Nghĩa Thục',
      'Sự chuyển biến xã hội, sự ra đời của Đảng Cộng sản Việt Nam (1930), Việt Nam Quốc dân Đảng và Mặt trận Việt Minh (1941)',
      'Bối cảnh Thế chiến II, Nhật đảo chính Pháp (9/3/1945), nạn đói Ất Dậu và Tổng khởi nghĩa tháng Tám 1945',
    ],
    dynasties: [
      {
        id: 'dyn-thuoc-dia-phap',
        name: 'Chính quyền Thuộc địa Pháp (Liên bang Đông Dương) & Triều đình Huế bảo hộ',
        timeframe: '1884 – 1945 (chiếm đóng Nam Kỳ từ 1862/1867)',
        capital: 'Hà Nội (phủ Toàn quyền Đông Dương từ 1902) & Huế (Nam triều danh nghĩa)',
        summary:
          'Chế độ thuộc địa nửa phong kiến: thực quyền thuộc Toàn quyền Đông Dương và hệ thống Khâm sứ/Thống sứ Pháp, triều đình Nguyễn chỉ giữ vai trò lễ nghi và hành chính phụ thuộc.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Mất chủ quyền quốc gia, bị chia tách thành ba chế độ pháp lý khác nhau; đồng thời hình thành các tổ chức chính trị hiện đại và ý thức quốc gia – dân tộc kiểu mới.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Kinh tế thuộc địa phụ thuộc chính quốc tập trung vào xuất khẩu gạo, cao su, than đá; hình thành đường sắt xuyên Việt, cảng biển và đô thị hiện đại (Sài Gòn, Hà Nội, Hải Phòng) bên cạnh sự bần cùng hóa nông dân.',
      },
      {
        domain: 'Xã hội & Pháp luật',
        summary:
          'Phân hóa giai cấp mới (công nhân đồn điền – hầm mỏ, tư sản dân tộc, trí thức Tây học) thay thế dần cấu trúc "sĩ – nông – công – thương" truyền thống.',
      },
      {
        domain: 'Văn hóa & Tôn giáo',
        summary:
          'Chữ Quốc ngữ phổ biến rộng rãi qua báo chí và xuất bản, mở ra phong trào Thơ Mới, văn xuôi hiện thực, kiến trúc Đông Dương và quá trình hiện đại hóa văn hóa Việt Nam.',
      },
    ],
    verificationStatus: 'verified_consensus',
    primarySourceIds: ['src-phapthuoc-nghiencuu', 'src-chauban-nguyen', 'src-luutruqg-1945', 'src-viensuhoc-lsvn'],
  },
  {
    id: 'ch-10',
    chapterNumber: 10,
    romanNumeral: 'X',
    slug: 'viet-nam-tu-1945-den-nay',
    title: 'Việt Nam từ năm 1945 đến nay: Độc lập, Thống nhất và Đổi Mới',
    shortTitle: 'Việt Nam 1945 – nay',
    timeframe: '1945 – 2026',
    startYear: 1945,
    endYear: null,
    summary:
      'Hành trình tám thập kỷ của nước Việt Nam hiện đại: từ Tuyên ngôn Độc lập 2/9/1945, hai cuộc chiến tranh kéo dài gắn liền Hiệp định Genève (1954) và Hiệp định Paris (1973), thống nhất đất nước năm 1975, đến bước ngoặt Đổi Mới năm 1986 và tiến trình hội nhập sâu rộng vào nền kinh tế toàn cầu thế kỷ XXI.',
    historicalContext:
      'Tuyên ngôn Độc lập ngày 2/9/1945 khai sinh nước Việt Nam Dân chủ Cộng hòa, nhưng đất nước lập tức bước vào 30 năm chiến tranh đan xen sâu sắc với cục diện Chiến tranh Lạnh (1945–1975). Sau ngày thống nhất 30/4/1975, Việt Nam trải qua giai đoạn khủng hoảng kinh tế – xã hội và xung đột biên giới cuối thập niên 1970 – đầu thập niên 1980 trước khi khởi xướng công cuộc Đổi Mới tại Đại hội VI (12/1986). Bốn thập kỷ Đổi Mới đã chuyển đổi căn bản cơ cấu kinh tế, xóa đói giảm nghèo trên quy mô lớn, mở rộng ngoại giao đa phương và đặt ra những bài toán mới về thể chế, năng suất, chuyển đổi số và phát triển bền vững.',
    keyTopics: [
      'Cách mạng tháng Tám, Tuyên ngôn Độc lập 2/9/1945 và xây dựng chính quyền non trẻ (Tổng tuyển cử 1946)',
      'Kháng chiến chống Pháp (1946–1954), Chiến dịch Điện Biên Phủ và Hiệp định Genève (1954)',
      'Giai đoạn 1954–1975: Hai miền với hai chế độ, chiến tranh Việt Nam, Hiệp định Paris (1973) và Đại thắng mùa Xuân 1975',
      'Thống nhất đất nước (1975–1986): thời kỳ bao cấp, khủng hoảng kinh tế và chiến tranh bảo vệ biên giới Tây Nam – phía Bắc',
      'Công cuộc Đổi Mới từ Đại hội VI (1986): Khoán 10, kinh tế nhiều thành phần và bình thường hóa quan hệ quốc tế',
      'Hội nhập quốc tế và phát triển thế kỷ XXI: ASEAN (1995), WTO (2007), chuyển đổi số và các thách thức đến 2026',
    ],
    dynasties: [
      {
        id: 'dyn-vn-hien-dai',
        name: 'Nhà nước Việt Nam hiện đại (VNDCCH 1945–1976 / CHXHCN Việt Nam 1976–nay)',
        timeframe: '1945 – nay (giai đoạn 1954–1975 song song tồn tại chính quyền Việt Nam Cộng hòa ở miền Nam)',
        capital: 'Hà Nội',
        founder: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập 2/9/1945',
        summary:
          'Từ nhà nước cộng hòa độc lập đầu tiên ở Đông Nam Á sau Thế chiến II, trải qua hai cuộc chiến tranh và thống nhất năm 1976 thành Cộng hòa Xã hội Chủ nghĩa Việt Nam.',
        epistemicKind: 'fact',
      },
    ],
    thematicOverview: [
      {
        domain: 'Chính trị & Nhà nước',
        summary:
          'Xây dựng hệ thống Hiến pháp (1946, 1959, 1980, 1992, 2013), thống nhất bộ máy nhà nước năm 1976 và tiếp tục cải cách hành chính – tinh gọn bộ máy trong giai đoạn hiện đại.',
      },
      {
        domain: 'Quân sự & Bảo vệ lãnh thổ',
        summary:
          'Chiến thắng Điện Biên Phủ (1954), quá trình đấu tranh quân sự – ngoại giao đến 1975, bảo vệ biên giới Tây Nam – phía Bắc (1978–1979) và bảo vệ chủ quyền biển đảo hiện đại.',
      },
      {
        domain: 'Kinh tế & Thương mại',
        summary:
          'Chuyển đổi lịch sử từ cơ chế kế hoạch hóa tập trung sang kinh tế thị trường định hướng xã hội chủ nghĩa (1986), trở thành mắt xích sản xuất – xuất khẩu quan trọng tại châu Á.',
      },
      {
        domain: 'Ngoại giao & Hội nhập',
        summary:
          'Từ phá vỡ thế bao vây cấm vận đầu thập niên 1990 sang chính sách ngoại giao đa phương hóa, đa dạng hóa: thành viên ASEAN, APEC, WTO và mạng lưới đối tác chiến lược toàn diện.',
      },
    ],
    epistemicWarning:
      'Ghi chú mốc nghiên cứu (Research Cutoff: 2026-12): Giai đoạn lịch sử cận – hiện đại (đặc biệt 1954–1975 và giai đoạn đương đại đến 2026) có nhiều nguồn lưu trữ ngoại giao, thống kê và góc nhìn sử học đa dạng. Các văn kiện gốc và số liệu kinh tế – xã hội giai đoạn sau 2020 cần được người dùng đối chiếu trực tiếp với Niên giám Thống kê và văn kiện lưu trữ quốc gia khi sử dụng cho mục đích trích dẫn học thuật.',
    verificationStatus: 'needs_primary_check',
    primarySourceIds: [
      'src-luutruqg-1945',
      'src-hiepdinh-geneve-paris',
      'src-doimoi-1986',
      'src-viensuhoc-lsvn',
      'src-tapchi-ncls',
    ],
  },
];
