import type {
  ArticleRecord,
  EventRecord,
  FigureRecord,
} from '../types/library';

export const MODERN_FIGURES: FigureRecord[] = [
  {
    id: 'fig-ho-quy-ly',
    name: 'Hồ Quý Ly',
    otherNames: ['Lê Quý Ly', 'Quốc Tổ Chương Hoàng', 'Thái thượng hoàng nhà Hồ'],
    lifespan: '1336–khoảng 1407 (hoặc sau 1407 tại Trung Quốc)',
    role: 'Nhà cải cách, người sáng lập Vương triều Hồ (Đại Ngu)',
    periodId: 'ch-06',
    dynastyName: 'Nhà Hồ (1400–1407)',
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Chính trị gia có tư tưởng cải cách quyết liệt bậc nhất thời trung đại Việt Nam; người đoạt ngôi nhà Trần lập triều Hồ (1400) và triển khai hàng loạt cải cách kinh tế, hành chính, văn hóa trước khi thất bại trước cuộc xâm lược của nhà Minh năm 1407.',
    biography:
      'Xuất thân từ dòng họ ngoại thích có thế lực lớn ở cuối triều Trần, Hồ Quý Ly từng bước nắm giữ trọng trách quân sự và triều chính dưới các đời Trần Nghệ Tông, Trần Thuận Tông và Trần Thiếu Đế trong bối cảnh Đại Việt suy kiệt bởi khủng hoảng điền trang và chiến tranh kéo dài với Chiêm Thành. Từ thập niên 1390, ông chủ trì xây dựng thành Tây Đô ở Thanh Hóa, thực hiện phát hành tiền giấy Thông bảo hội sao và phép hạn điền. Năm 1400, Hồ Quý Ly lên ngôi hoàng đế, đổi quốc hiệu là Đại Ngu rồi sớm nhường ngôi cho con là Hồ Hán Thương để làm Thái thượng hoàng trực tiếp điều hành quốc sự. Năm 1407, trước đại quân Minh xâm lược, phòng tuyến của nhà Hồ tan vỡ và cha con ông bị bắt giải về Kim Lăng.',
    keyContributions: [
      'Khởi xướng chương trình cải cách toàn diện: phát hành tiền giấy Thông bảo hội sao (1396), chính sách hạn điền (1397) và hạn nô (1401) nhằm giải thể chế độ điền trang thái ấp quý tộc.',
      'Đề cao chữ Nôm trong giáo dục và dịch thuật kinh điển (dịch thiên Vô dật), cải cách chế độ khoa cử theo hướng thực dụng, đưa môn toán vào thi tuyển.',
      'Xây dựng thành đá Tây Đô (Thanh Hóa) — công trình kiến trúc quân sự bằng đá khối độc đáo thời trung đại.',
    ],
    historiographyNote:
      'Chính sử Nho giáo triều Lê và triều Nguyễn phê phán gay gắt Hồ Quý Ly với tội danh "soán nghịch" nhà Trần và làm mất nước vào tay nhà Minh. Sử học hiện đại đánh giá đa chiều hơn: ghi nhận tầm nhìn cải cách táo bạo nhằm cứu vãn khủng hoảng chế độ quý tộc Trần, nhưng đồng thời chỉ ra sự nóng vội, thiếu nền tảng kinh tế – xã hội cho tiền giấy và sai lầm trong việc cố kết lòng dân khi đối diện họa ngoại xâm.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch06'],
  },
  {
    id: 'fig-le-loi',
    name: 'Lê Lợi',
    otherNames: ['Bình Định Vương', 'Lê Thái Tổ'],
    lifespan: '1385–1433',
    role: 'Lãnh tụ Khởi nghĩa Lam Sơn, Hoàng đế khai sáng Vương triều Lê sơ',
    periodId: 'ch-06',
    dynastyName: 'Nhà Lê sơ (1428–1527)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Hào trưởng vùng Lam Sơn (Thanh Hóa), người tổ chức và lãnh đạo cuộc khởi nghĩa giải phóng dân tộc kéo dài mười năm (1418–1427), chấm dứt ách đô hộ nhà Minh và mở ra kỷ nguyên độc lập mới của Đại Việt.',
    biography:
      'Sinh ra trong một gia đình hào trưởng giàu uy tín tại Lam Sơn (Thanh Hóa), Lê Lợi từ chối làm quan cho chính quyền đô hộ nhà Minh. Sau Hội thề Lũng Nhai (1416), ông dựng cờ khởi nghĩa năm 1418. Vượt qua giai đoạn cực kỳ gian khổ ở núi rừng Chí Linh, Lê Lợi lắng nghe kế sách của Nguyễn Chích chuyển hướng chiến lược vào Nghệ An (1424), kết hợp nhuần nhuyễn giữa tài mưu lược quân sự với đường lối ngoại giao và tâm công của Nguyễn Trãi. Sau các chiến thắng quyết định tại Tốt Động – Chúc Động và Chi Lăng – Xương Giang, ông chủ trương hòa hiếu tại Hội thề Đông Quan (1427) để quân Minh rút về nước trong danh dự. Năm 1428, ông lên ngôi Hoàng đế (Lê Thái Tổ), phục hồi quốc hiệu Đại Việt và đặt nền móng cho thể chế nhà Lê sơ.',
    keyContributions: [
      'Quy tụ hào kiệt khắp nước, dẫn dắt Khởi nghĩa Lam Sơn từ lực lượng địa phương thành cuộc chiến tranh giải phóng dân tộc thắng lợi hoàn toàn.',
      'Chấp nhận chiến lược "đánh vào lòng người" và giải pháp ngoại giao mềm dẻo tại Hội thề Đông Quan, hạn chế đổ máu và xác lập hòa bình lâu dài với nhà Minh.',
      'Khôi phục bộ máy hành chính, thực thi phép quân điền bước đầu, chấn hưng nông nghiệp và khoa cử sau hai mươi năm chiến loạn thời Minh thuộc.',
    ],
    historiographyNote:
      'Các nguồn sử liệu như Đại Việt sử ký toàn thư và Lam Sơn thực lục đều thống nhất về vai trò trụ cột của Lê Lợi trong việc giành lại độc lập. Một số nghiên cứu hiện đại cũng lưu ý mâu thuẫn chính trị cuối đời ông giữa nhóm công thần võ tướng Thanh Hóa và tầng lớp văn thần trong việc thanh trừng nội bộ (như vụ án Trần Nguyên Hãn, Phạm Văn Xảo).',
    sourceIds: ['src-dvsktt', 'src-binhngo-daicao', 'src-viensuhoc-lsvn'],
    relatedArticleIds: ['art-ch06', 'art-ch07'],
  },
  {
    id: 'fig-nguyen-trai',
    name: 'Nguyễn Trãi',
    otherNames: ['Ức Trai'],
    lifespan: '1380–1442',
    role: 'Nhà tư tưởng, nhà ngoại giao, quân sư Khởi nghĩa Lam Sơn, Danh nhân văn hóa',
    periodId: 'ch-06',
    dynastyName: 'Nhà Lê sơ (1428–1527)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Bậc khai quốc công thần kiệt xuất về tư tưởng chính trị, ngoại giao và văn học; tác giả Bình Ngô đại cáo — bản tuyên ngôn độc lập khẳng định chủ quyền lãnh thổ, văn hiến và tư tưởng nhân nghĩa Đại Việt.',
    biography:
      'Đỗ Thái học sinh năm 1400 dưới triều Hồ, Nguyễn Trãi mang nỗi đau mất nước và gia biến khi cha ông là Nguyễn Phi Khanh bị quân Minh giải sang Trung Quốc. Ông tìm vào Lam Sơn dâng Bình Ngô sách, trở thành mưu sĩ thân cận của Lê Lợi trong suốt chặng đường quyết định của cuộc khởi nghĩa. Ông trực tiếp soạn thảo hàng loạt thư từ dụ hàng tướng tá nhà Minh (tập hợp trong Quân trung từ mệnh tập) và thay mặt Lê Lợi soạn Bình Ngô đại cáo năm 1428. Dù có công lớn trong công cuộc khai quốc, Nguyễn Trãi gặp nhiều nghi kỵ trong chốn quan trường thời Lê sơ và chịu thảm án Lệ Chi Viên (1442) trước khi được vua Lê Thánh Tông minh oan năm 1464.',
    keyContributions: [
      'Xây dựng và thực hành nghệ thuật "tâm công" (đánh bằng lòng người và ngoại giao), làm tan rã ý chí chiến đấu của nhiều đồn lũy quân Minh không cần đổ máu.',
      'Soạn thảo Bình Ngô đại cáo (1428), hệ thống hóa học thuyết chủ quyền quốc gia Đại Việt trên các phương diện lãnh thổ, văn hiến, phong tục và lịch sử triều đại.',
      'Đóng góp nền tảng cho văn học chữ Nôm (Quốc âm thi tập), địa lý học (Dư địa chí) và tư tưởng trị quốc "lấy dân làm gốc".',
    ],
    historiographyNote:
      'Sử học trong và ngoài nước đánh giá Nguyễn Trãi là đỉnh cao của tư tưởng nhân văn Việt Nam thế kỷ XV. Riêng về vụ án Lệ Chi Viên (1442), nguyên nhân sâu xa vẫn được các nhà nghiên cứu phân tích như hệ quả của xung đột quyền lực trong cung đình thời Lê Thái Tông hơn là chứng cứ hình sự thuần túy.',
    sourceIds: ['src-dvsktt', 'src-binhngo-daicao', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch06', 'art-ch07'],
  },
  {
    id: 'fig-le-thanh-tong',
    name: 'Lê Thánh Tông',
    otherNames: ['Lê Tư Thành', 'Quang Thuận', 'Hồng Đức'],
    lifespan: '1442–1497',
    role: 'Hoàng đế nhà Lê sơ, nhà cải cách thể chế và pháp chế đỉnh cao thế kỷ XV',
    periodId: 'ch-07',
    dynastyName: 'Nhà Lê sơ (1428–1527)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Vị vua trị vì 37 năm (1460–1497) đưa chế độ quân chủ quan liêu tập quyền Đại Việt đạt đến đỉnh cao về tổ chức hành chính, pháp luật, giáo dục khoa cử và mở rộng lãnh thổ.',
    biography:
      'Lên ngôi sau biến cố chính trị phế truất Lê Nghi Dân năm 1460, Lê Thánh Tông chấm dứt tình trạng công thần lộng quyền đầu triều Lê và tiến hành cuộc cải cách thể chế quy mô lớn nhất lịch sử quân chủ Việt Nam. Ông trực tiếp điều hành bộ máy trung ương qua Lục bộ, Lục khoa, Lục tự; phân chia hành chính thành 13 đạo thừa tuyên có cơ chế phân quyền – giám sát nội bộ giữa Đô ty, Thừa ty và Hiến ty. Dưới hai niên hiệu Quang Thuận và Hồng Đức, Quốc triều hình luật (Bộ luật Hồng Đức) được tập đại thành, khoa cử Nho học phát triển cực thịnh với lệ khắc bia Tiến sĩ tại Văn Miếu (1484), và đạo thừa tuyên Quảng Nam được thiết lập năm 1471.',
    keyContributions: [
      'Cải cách triệt để bộ máy nhà nước trung ương và 13 đạo thừa tuyên, xác lập mô hình quân chủ quan liêu Nho giáo chặt chẽ, chuyên môn hóa cao.',
      'Hoàn thiện và ban hành Quốc triều hình luật (Bộ luật Hồng Đức) cùng chế độ quân điền và Bản đồ Hồng Đức.',
      'Chấn hưng giáo dục khoa cử, lập Hội Tao Đàn, thúc đẩy văn học chữ Hán lẫn chữ Nôm và mở rộng cương vực về phía Nam đến vùng Quảng Nam – Bình Định.',
    ],
    historiographyNote:
      'Các bộ chính sử và nghiên cứu hiện đại đều xem thời Hồng Đức là mẫu hình thịnh trị điển hình của nhà nước quân chủ Đại Việt. Đồng thời, nhiều học giả cũng phân tích mặt hạn chế dài hạn của mô hình quá đề cao Nho giáo độc tôn và kiểm soát chặt thương nghiệp, góp phần tạo nên sự xơ cứng nhất định trong tư duy kinh tế của các triều đại kế tiếp.',
    sourceIds: ['src-dvsktt', 'src-hongduc-quocluat', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch07'],
  },
  {
    id: 'fig-mac-dang-dung',
    name: 'Mạc Đăng Dung',
    otherNames: ['Mạc Thái Tổ'],
    lifespan: '1483–1541',
    role: 'Võ tướng cuối thời Lê sơ, người sáng lập Vương triều Mạc',
    periodId: 'ch-07',
    dynastyName: 'Nhà Mạc (1527–1592 tại Thăng Long)',
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Từ một võ tướng xuất thân tầng lớp bình dân ở Hải Dương, Mạc Đăng Dung nắm quyền lực khi nhà Lê sơ khủng hoảng trầm trọng, lập nên nhà Mạc năm 1527 và mở đầu thời kỳ phân tranh Nam – Bắc triều.',
    biography:
      'Xuất thân từ vùng Cổ Trai (Hải Phòng ngày nay), Mạc Đăng Dung thăng tiến nhanh trong quân đội nhờ tài võ nghệ và khả năng dẹp loạn khi triều đình Lê sơ suy đồi dưới các đời Lê Uy Mục, Lê Tương Dực. Nắm quyền phụ chính dưới triều Lê Chiêu Tông và Lê Cung Hoàng, ông từng bước loại bỏ các phe phái đối lập rồi nhận chiếu nhường ngôi năm 1527, lập ra nhà Mạc đóng đô ở Thăng Long. Để đối phó với sức ép quân sự từ nhà Minh đồng thời tập trung đối đầu với thế lực "phù Lê" ở Thanh Hóa, ông thực hiện chính sách ngoại giao nhượng bộ ở biên giới năm 1540 — sự kiện gây tranh luận kéo dài nhiều thế kỷ trong sử học.',
    keyContributions: [
      'Chấm dứt giai đoạn hỗn loạn cuối thời Lê sơ tại đồng bằng Bắc Bộ, ổn định trật tự xã hội và duy trì đều đặn các khoa thi tiến sĩ (đào tạo nhiều nhân tài như Nguyễn Bỉnh Khiêm).',
      'Khuyến khích phát triển kinh tế công thương, mở rộng sản xuất gốm sứ xuất khẩu và nới lỏng sự kiểm soát khắt khe đối với thương nghiệp và sinh hoạt tôn giáo dân gian.',
    ],
    historiographyNote:
      'Trong nhiều thế kỷ, chính sử triều Lê trung hưng và triều Nguyễn gọi nhà Mạc là "ngụy triều" và chỉ trích nặng nề hành động hàng phục nhà Minh năm 1540 tại Trấn Nam Quan. Sử học hiện đại tách bạch hai phương diện: vẫn phê phán sự nhượng bộ ngoại giao thiếu khí phách của Mạc Đăng Dung, nhưng đồng thời phục hồi vị trí lịch sử khách quan của vương triều Mạc như một triều đại chính thức có nhiều thành tựu về kinh tế hàng hóa, giáo dục và nghệ thuật thế kỷ XVI.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch07'],
  },
  {
    id: 'fig-nguyen-hoang',
    name: 'Nguyễn Hoàng',
    otherNames: ['Chúa Tiên', 'Đoan Quốc công'],
    lifespan: '1525–1613',
    role: 'Người đặt nền móng cho chính quyền Chúa Nguyễn ở Đàng Trong',
    periodId: 'ch-07',
    dynastyName: 'Chúa Nguyễn Đàng Trong (1558–1777)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Con trai thứ của Nguyễn Kim; người chủ động xin vào trấn thủ Thuận Hóa năm 1558 để tránh hiểm họa từ anh rể Trịnh Kiểm, qua đó đặt nền tảng kiến thiết vùng đất Đàng Trong và đẩy mạnh tiến trình mở cõi về phương Nam.',
    biography:
      'Sau khi Nguyễn Kim bị đầu độc và anh trai Nguyễn Uông bị sát hại dưới tay quyền thần Trịnh Kiểm, Nguyễn Hoàng tìm lời khuyên từ danh sĩ Nguyễn Bỉnh Khiêm ("Hoành Sơn nhất đái, vạn đại dung thân") rồi xin vào trấn thủ Thuận Hóa năm 1558, về sau kiêm quản cả Quảng Nam (1570). Tại vùng đất biên viễn còn thưa dân, ông thi hành chính sách khoan dung, thu phục dân bản địa lẫn lưu dân Bắc Hà, mở rộng giao thương quốc tế tại Hội An, củng cố quốc phòng và từng bước tạo thế tự chủ bền vững tách khỏi quyền chi phối của phủ Chúa Trịnh sau năm 1600.',
    keyContributions: [
      'Xây dựng căn cứ chính trị – kinh tế vững chắc ở Thuận – Quảng, khởi đầu cho thực thể Đàng Trong năng động gắn với thương mại biển.',
      'Chủ trương thu hút thương nhân quốc tế (Nhật Bản, Trung Hoa, Bồ Đào Nha...) qua thương cảng Hội An và xây dựng lực lượng thủy quân tinh nhuệ.',
      'Mở rộng ảnh hưởng hành chính về phía Nam đến vùng Phú Yên (1611), đặt tiền đề cho các thế hệ Chúa Nguyễn sau tiếp tục khai khẩn vùng Nam Trung Bộ và Nam Bộ.',
    ],
    historiographyNote:
      'Các nhà sử học nhìn nhận quyết định năm 1558 của Nguyễn Hoàng vừa xuất phát từ nhu cầu sinh tồn chính trị trong nội bộ tập đoàn Lê – Trịnh, vừa trở thành bước ngoặt cấu trúc của địa – chính trị Việt Nam, định hình hai không gian phát triển Đàng Ngoài – Đàng Trong suốt hơn hai thế kỷ.',
    sourceIds: ['src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch07', 'art-ch08'],
  },
  {
    id: 'fig-nguyen-hue',
    name: 'Nguyễn Huệ',
    otherNames: ['Hoàng đế Quang Trung', 'Bắc Bình Vương'],
    lifespan: '1753–1792',
    role: 'Thiên tài quân sự, lãnh tụ kiệt xuất của Phong trào Tây Sơn và Hoàng đế Quang Trung',
    periodId: 'ch-08',
    dynastyName: 'Nhà Tây Sơn (1778–1802)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nhà quân sự bách chiến bách thắng và nhà cải cách giàu khát vọng cuối thế kỷ XVIII; người đánh tan quân Xiêm tại Rạch Gầm – Xoài Mút (1785), xóa bỏ cục diện Trịnh – Nguyễn (1786) và đại phá quân Thanh tại Ngọc Hồi – Đống Đa (1789).',
    biography:
      'Cùng hai anh em Nguyễn Nhạc và Nguyễn Lữ khởi nghĩa từ ấp Tây Sơn (Bình Định) năm 1771, Nguyễn Huệ sớm nổi lên là linh hồn quân sự của phong trào nông dân Tây Sơn. Ông chỉ huy chiến dịch lật đổ chính quyền Chúa Nguyễn, đập tan 5 vạn quân Xiêm ở Rạch Gầm – Xoài Mút (1785), rồi tiến ra Bắc Hà diệt tập đoàn Chúa Trịnh (1786). Cuối năm 1788, khi 29 vạn quân Thanh kéo vào Thăng Long theo lời cầu viện của Lê Chiêu Thống, Nguyễn Huệ lên ngôi Hoàng đế Quang Trung tại Phú Xuân, tổ chức cuộc hành quân thần tốc và giành đại thắng Ngọc Hồi – Đống Đa ngay dịp Tết Kỷ Dậu (1789). Trong hơn ba năm trị vì ngắn ngủi trước khi mất đột ngột năm 1792, ông khởi xướng hàng loạt cải cách táo bạo về nông nghiệp, giáo dục chữ Nôm và ngoại giao.',
    keyContributions: [
      'Lập hai chiến công bảo vệ độc lập dân tộc kinh điển ở cả hai đầu đất nước: Rạch Gầm – Xoài Mút (1785) và Ngọc Hồi – Đống Đa (1789).',
      'Đập tan ranh giới sông Gianh chia cắt Đàng Trong – Đàng Ngoài kéo dài hơn hai thế kỷ, mở đường cho quá trình tái thống nhất đất nước.',
      'Ban Chiếu khuyến nông, thành lập Sùng Chính viện do Nguyễn Thiếp đứng đầu, đưa chữ Nôm vào văn bản hành chính và dịch thuật kinh sách.',
    ],
    historiographyNote:
      'Sử học hiện đại thống nhất cao về thiên tài quân sự và tư duy cải cách tiến bộ của Quang Trung, đồng thời đánh giá cái chết đột ngột của ông ở tuổi 39 (1792) là nguyên nhân trực tiếp khiến triều Tây Sơn không kịp thể chế hóa cải cách và nhanh chóng suy yếu trước cuộc phản công của Nguyễn Ánh.',
    sourceIds: ['src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch08'],
  },
  {
    id: 'fig-nguyen-anh',
    name: 'Nguyễn Ánh',
    otherNames: ['Hoàng đế Gia Long', 'Nguyễn Phúc Ánh'],
    lifespan: '1762–1820',
    role: 'Hoàng đế sáng lập Vương triều Nguyễn, người thống nhất lãnh thổ Việt Nam năm 1802',
    periodId: 'ch-08',
    dynastyName: 'Nhà Nguyễn (1802–1945)',
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Hậu duệ dòng Chúa Nguyễn; sau gần 25 năm tranh chấp khốc liệt với nhà Tây Sơn, ông lên ngôi Hoàng đế Gia Long năm 1802, thiết lập vương triều Nguyễn và lần đầu tiên thống nhất một dải lãnh thổ Việt Nam hoàn chỉnh từ Mục Nam Quan đến mũi Cà Mau.',
    biography:
      'Sống sót sau khi chính quyền Chúa Nguyễn bị Tây Sơn đánh đổ năm 1777, Nguyễn Ánh trải qua nhiều lần thất bại tại Nam Bộ và từng cầu viện quân Xiêm (dẫn tới thất bại năm 1785) cũng như tìm kiếm hỗ trợ kỹ thuật quân sự từ Pháp thông qua giám mục Bá Đa Lộc (Pigneau de Béhaine). Sau khi chiếm lại Gia Định năm 1788, ông xây dựng hậu phương kinh tế – nông nghiệp – đóng tàu vững mạnh, tận dụng sự suy yếu của Tây Sơn sau cái chết của Quang Trung để tiến quân ra Bắc. Năm 1802, Nguyễn Ánh lên ngôi tại Phú Xuân (Huế), lấy niên hiệu Gia Long, chính thức xác lập quốc hiệu Việt Nam năm 1804 và ban hành Hoàng Việt luật lệ năm 1815.',
    keyContributions: [
      'Hoàn tất quá trình thống nhất lãnh thổ Việt Nam trên quy mô toàn vẹn chưa từng có trước đó và đặt quốc hiệu Việt Nam (1804).',
      'Xây dựng Kinh thành Huế, thiết lập hệ thống đồn điền khai khẩn ở Nam Bộ, chấn chỉnh thủy lợi và tái thiết hệ thống giao thông Bắc – Nam (đường Thiên Lý).',
      'Tổ chức quản lý và khẳng định chủ quyền hành chính trên các vùng biên giới và hải đảo (tiếp nối đội Hoàng Sa).',
    ],
    historiographyNote:
      'Nguyễn Ánh là một trong những nhân vật gây tranh luận sâu sắc nhất trong sử học Việt Nam hiện đại. Một khuynh hướng phê phán gay gắt hành động cầu viện quân Xiêm (1784–1785) và ký Hiệp ước Versailles (1787) mở kẽ hở cho sự can thiệp của phương Tây. Khuynh hướng nghiên cứu đổi mới gần đây nhấn mạnh cần đánh giá khách quan công lao tổ chức quản trị, xây dựng hậu phương Gia Định và thiết lập khối thống nhất lãnh thổ quốc gia năm 1802, đồng thời phân tích giới hạn lịch sử của một vương triều quân chủ bảo thủ.',
    sourceIds: ['src-chauban-nguyen', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch08'],
  },
  {
    id: 'fig-minh-mang',
    name: 'Minh Mạng',
    otherNames: ['Nguyễn Phúc Đảm', 'Nguyễn Thánh Tổ'],
    lifespan: '1791–1841',
    role: 'Hoàng đế thứ hai nhà Nguyễn, kiến trúc sư cải cách hành chính cấp tỉnh năm 1831–1832',
    periodId: 'ch-08',
    dynastyName: 'Nhà Nguyễn (1802–1945)',
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Vị hoàng đế đưa mô hình quân chủ tập quyền nhà Nguyễn lên đỉnh cao thông qua cuộc cải cách hành chính quy mô toàn quốc năm 1831–1832, nhưng đồng thời gây tranh luận về chính sách đối ngoại thận trọng và cấm đạo Công giáo.',
    biography:
      'Lên ngôi năm 1820 sau khi Gia Long qua đời, Minh Mạng là vị vua uyên bác Nho học, làm việc cần mẫn và quyết đoán trong công cuộc tập quyền hóa bộ máy nhà nước. Ông bãi bỏ hai đơn vị bán tự trị lớn là Bắc Thành và Gia Định Thành, tiến hành cải cách hành chính năm 1831–1832 chia cả nước thành 30 tỉnh (cùng phủ Thừa Thiên) đặt dưới sự kiểm soát trực tiếp của triều đình Huế; lập Nội các và Cơ mật viện; hoàn thiện hệ thống Châu bản triều Nguyễn; đổi quốc hiệu là Đại Nam (1838) và cho đo đạc, cắm mốc chủ quyền tại Hoàng Sa. Tuy nhiên, triều đại ông cũng chứng kiến nhiều cuộc khởi nghĩa nông dân – địa phương lớn và chính sách đóng cửa giao thương với phương Tây, cấm đạo Công giáo nghiêm ngặt.',
    keyContributions: [
      'Thực hiện cuộc cải cách hành chính 1831–1832 thiết lập hệ thống đơn vị hành chính cấp tỉnh thống nhất — nền tảng địa giới hành chính Việt Nam hiện đại.',
      'Kiện toàn bộ máy trung ương (Nội các, Cơ mật viện, Đô sát viện), chuẩn hóa quy trình hành chính và lưu trữ Châu bản triều Nguyễn.',
      'Chú trọng khảo sát địa lý, vẽ bản đồ quốc gia và phái thuyền công ra đo đạc, dựng bia chủ quyền tại quần đảo Hoàng Sa (được ghi nhận trong Châu bản).',
    ],
    historiographyNote:
      'Giới sử học đánh giá cao năng lực quản trị hành chính, tư duy thống nhất quốc gia và ý thức chủ quyền biển đảo của Minh Mạng; ngược lại, nhiều học giả phê phán chính sách trọng nông ức thương, cấm đạo khắt khe và đóng cửa với thương mại phương Tây đã bỏ lỡ cơ hội tiếp cận công nghiệp hóa đầu thế kỷ XIX và tạo cớ cho thực dân Pháp can thiệp về sau.',
    sourceIds: ['src-chauban-nguyen', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch08', 'art-ch09'],
  },
  {
    id: 'fig-phan-boi-chau',
    name: 'Phan Bội Châu',
    otherNames: ['Sào Nam', 'Phan Văn San'],
    lifespan: '1867–1940',
    role: 'Nhà yêu nước, lãnh tụ phong trào Đông Du và xu hướng cứu nước dân chủ tư sản bằng bạo động',
    periodId: 'ch-09',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sĩ phu yêu nước tiêu biểu nhất đầu thế kỷ XX theo khuynh hướng vận động giải phóng dân tộc bằng tổ chức cách mạng và bạo động vũ trang; người khởi xướng Duy Tân hội (1904), phong trào Đông Du (1905–1908) và Việt Nam Quang phục hội (1912).',
    biography:
      'Sinh tại Nam Đàn (Nghệ An), đỗ Giải nguyên khoa Canh Tý (1900), Phan Bội Châu sớm nhận ra sự bế tắc của phong trào Cần Vương và tìm hướng cứu nước mới chịu ảnh hưởng của tư tưởng duy tân Đông Á (Lương Khải Siêu, Minh Trị Duy tân Nhật Bản). Năm 1904, ông lập Duy Tân hội; từ 1905 sang Nhật tổ chức phong trào Đông Du đưa khoảng 200 thanh niên Việt Nam du học. Khi Nhật cấu kết với Pháp trục xuất lưu học sinh (1908–1909) và Cách mạng Tân Hợi (1911) thành công ở Trung Quốc, ông chuyển từ lập trường quân chủ lập hiến sang dân chủ cộng hòa, lập Việt Nam Quang phục hội (1912). Năm 1925, ông bị mật thám Pháp bắt tại Thượng Hải, đưa về giam lỏng ở Bến Ngự (Huế) cho đến cuối đời.',
    keyContributions: [
      'Chuyển đổi tư tưởng yêu nước từ khuôn khổ "trung quân" phong kiến sang ý thức quốc dân và tổ chức cách mạng hiện đại.',
      'Khơi dậy cao trào học tập khoa học – quân sự mới qua phong trào Đông Du và truyền bá mạnh mẽ tinh thần yêu nước qua hàng loạt tác phẩm văn thơ (Việt Nam vong quốc sử, Hải ngoại huyết thư...).',
      'Truyền cảm hứng trực tiếp cho nhiều thế hệ thanh niên yêu nước đầu thế kỷ XX trước khi các chính đảng hiện đại ra đời.',
    ],
    historiographyNote:
      'Sử học ghi nhận tâm huyết và vai trò mở đường to lớn của Phan Bội Châu, đồng thời phân tích hạn chế chiến lược của phương pháp trông cậy ngoại viện (như đế quốc Nhật) và thiếu một cơ sở giai cấp – tổ chức sâu rộng trong nước để duy trì đấu tranh bền vững.',
    sourceIds: ['src-phapthuoc-nghiencuu', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch09'],
  },
  {
    id: 'fig-phan-chau-trinh',
    name: 'Phan Châu Trinh',
    otherNames: ['Tây Hồ', 'Hy Mã'],
    lifespan: '1872–1926',
    role: 'Nhà tư tưởng duy tân, lãnh tụ phong trào cải cách dân chủ ôn hòa đầu thế kỷ XX',
    periodId: 'ch-09',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nhà khai sáng kiệt xuất chủ trương "khai dân trí, chấn dân khí, hậu dân sinh", phê phán triệt để chế độ quân chủ chuyên chế hủ bại và kêu gọi hiện đại hóa văn hóa – giáo dục – kinh tế làm nền tảng cho độc lập dân tộc.',
    biography:
      'Đỗ Phó bảng năm 1901 tại Quảng Nam, Phan Châu Trinh sớm từ quan để dấn thân vào con đường vận động cải cách xã hội. Khác với chủ trương bạo động và cầu viện Nhật Bản của Phan Bội Châu, ông đặt trọng tâm vào tự lực tự cường từ bên trong thông qua phong trào Duy Tân (1906–1908) ở Trung Kỳ và cổ vũ mô hình Đông Kinh Nghĩa Thục (1907) tại Hà Nội: dạy chữ Quốc ngữ, mở trường tân học, lập thương hội và bài trừ hủ tục. Sau phong trào chống thuế Trung Kỳ năm 1908, ông bị bắt đày ra Côn Đảo rồi sang Pháp hoạt động chính trị công khai suốt 14 năm (1911–1925). Lễ truy điệu ông năm 1926 trở thành cuộc biểu dương tinh thần yêu nước rộng khắp cả nước.',
    keyContributions: [
      'Đề xướng cương lĩnh khai sáng toàn diện "Khai dân trí, chấn dân khí, hậu dân sinh", thúc đẩy chuyển đổi văn hóa truyền thống sang hiện đại.',
      'Phê phán trực diện chế độ quân chủ chuyên chế lỗi thời (Thất điều thư) và tiên phong cổ vũ tư tưởng dân quyền, pháp quyền và cộng hòa tại Việt Nam.',
      'Thúc đẩy mạnh mẽ việc phổ cập chữ Quốc ngữ, thực nghiệp và giáo dục mới trong tầng lớp nhân dân.',
    ],
    historiographyNote:
      'Trong sử học cận đại, Phan Châu Trinh từng bị một số đánh giá trước đây phê phán là "cải lương, ảo tưởng vào chính quyền thuộc địa Pháp". Nghiên cứu những thập niên gần đây nhìn nhận công bằng và sâu sắc hơn: tư tưởng dân chủ, pháp quyền và khai sáng văn hóa của ông có giá trị lâu dài, bổ sung biện chứng cho con đường bạo động của Phan Bội Châu.',
    sourceIds: ['src-phapthuoc-nghiencuu', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch09'],
  },
  {
    id: 'fig-ho-chi-minh',
    name: 'Hồ Chí Minh',
    otherNames: ['Nguyễn Tất Thành', 'Nguyễn Ái Quốc'],
    lifespan: '1890–1969',
    role: 'Lãnh tụ phong trào giải phóng dân tộc, người sáng lập Đảng Cộng sản Việt Nam và Chủ tịch đầu tiên nước Việt Nam Dân chủ Cộng hòa',
    periodId: 'ch-10',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nhân vật trung tâm của lịch sử Việt Nam thế kỷ XX; người tìm ra con đường kết hợp độc lập dân tộc với cách mạng vô sản, sáng lập Đảng Cộng sản Việt Nam (1930), lãnh đạo Cách mạng tháng Tám và đọc Tuyên ngôn Độc lập ngày 2/9/1945.',
    biography:
      'Sinh tại Nam Đàn (Nghệ An), năm 1911 Nguyễn Tất Thành rời bến Nhà Rồng ra đi tìm đường cứu nước qua nhiều châu lục. Năm 1919, với tên Nguyễn Ái Quốc, ông gửi Bản yêu sách của nhân dân An Nam tới Hội nghị Versailles; năm 1920 ông tiếp cận Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và thuộc địa của Lênin, tham gia sáng lập Đảng Cộng sản Pháp. Thập niên 1920, ông chuẩn bị tư tưởng và tổ chức qua Hội Việt Nam Cách mạng Thanh niên và chủ trì hội nghị thành lập Đảng Cộng sản Việt Nam (3/2/1930). Trở về nước năm 1941, ông cùng Trung ương Đảng thành lập Mặt trận Việt Minh, lãnh đạo Tổng khởi nghĩa tháng Tám thành công và khai sinh nước Việt Nam Dân chủ Cộng hòa (2/9/1945). Ông lãnh đạo nhân dân trong kháng chiến chống Pháp (1946–1954) và giai đoạn đầu cuộc kháng chiến chống Mỹ, thống nhất đất nước trước khi qua đời năm 1969.',
    keyContributions: [
      'Giải quyết cuộc khủng hoảng đường lối cứu nước đầu thế kỷ XX bằng việc sáng lập Đảng Cộng sản Việt Nam (1930) và Mặt trận Việt Minh (1941) trên nền tảng đại đoàn kết dân tộc.',
      'Soạn thảo và tuyên đọc Tuyên ngôn Độc lập (2/9/1945), khẳng định quyền tự quyết dân tộc trước công luận quốc tế, đặt nền móng cho nhà nước Việt Nam hiện đại.',
      'Chủ trì đường lối ngoại giao mềm dẻo ("dĩ bất biến, ứng vạn biến") giai đoạn 1945–1946 và định hình tư tưởng kết hợp độc lập dân tộc với tiến bộ xã hội.',
    ],
    historiographyNote:
      'Cả sử học Việt Nam lẫn đa số học giả quốc tế đều đánh giá Hồ Chí Minh là nhà lãnh đạo chống thực dân có tầm ảnh hưởng toàn cầu thế kỷ XX. Các cuộc thảo luận học thuật quốc tế thường tập trung phân tích tỷ trọng giữa chủ nghĩa dân tộc và chủ nghĩa cộng sản quốc tế trong tư duy chiến lược của ông ở từng giai đoạn (1920–1945 và thời Chiến tranh Lạnh).',
    sourceIds: [
      'src-phapthuoc-nghiencuu',
      'src-luutruqg-1945',
      'src-hiepdinh-geneve-paris',
      'src-viensuhoc-lsvn',
    ],
    relatedArticleIds: ['art-ch09', 'art-ch10'],
  },
  {
    id: 'fig-vo-nguyen-giap',
    name: 'Võ Nguyên Giáp',
    otherNames: ['Đại tướng Võ Nguyên Giáp', 'Anh Văn'],
    lifespan: '1911–2013',
    role: 'Đại tướng đầu tiên, Tổng Tư lệnh Quân đội Nhân dân Việt Nam, nhà chỉ huy quân sự chiến lược',
    periodId: 'ch-10',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Từ một giáo sư sử học trở thành vị Tổng Tư lệnh kiệt xuất của Quân đội Nhân dân Việt Nam; người trực tiếp chỉ huy Chiến dịch Điện Biên Phủ (1954) và đóng vai trò trụ cột trong chiến lược quân sự cuộc chiến tranh thống nhất đất nước (1954–1975).',
    biography:
      'Sinh tại Lệ Thủy (Quảng Bình), tốt nghiệp cử nhân luật và từng giảng dạy lịch sử tại trường Tư thục Thăng Long (Hà Nội), Võ Nguyên Giáp sớm tham gia hoạt động báo chí công khai thời Mặt trận Dân chủ rồi sang Trung Quốc gặp Nguyễn Ái Quốc năm 1940. Ngày 22/12/1944, ông trực tiếp thành lập Đội Việt Nam Tuyên truyền Giải phóng quân. Được phong quân hàm Đại tướng đầu tiên năm 1948, ông chỉ huy các chiến dịch lớn trong kháng chiến chống Pháp, đặc biệt là quyết định thay đổi phương châm tác chiến từ "đánh nhanh, thắng nhanh" sang "đánh chắc, tiến chắc" làm nên chiến thắng Điện Biên Phủ (7/5/1954). Giai đoạn 1954–1975, trên cương vị Bộ trưởng Quốc phòng và Bí thư Quân ủy Trung ương, ông tham gia hoạch định chiến lược tổng thể và chỉ đạo cuộc Tổng tiến công mùa Xuân 1975.',
    keyContributions: [
      'Xây dựng Quân đội Nhân dân Việt Nam từ các đội du kích nhỏ thành lực lượng chính quy, hiện đại, gắn bó chặt chẽ với học thuyết chiến tranh nhân dân.',
      'Đưa ra quyết định chiến lược chuyển sang "đánh chắc, tiến chắc" tại Điện Biên Phủ (1954), giáng đòn quyết định làm sụp đổ chủ nghĩa thực dân cũ của Pháp tại Đông Dương.',
      'Góp phần hoạch định tổ chức hậu cần chiến lược (tuyến Trường Sơn) và nhịp độ tiến công quyết định trong Chiến dịch Hồ Chí Minh (1975).',
    ],
    historiographyNote:
      'Võ Nguyên Giáp được giới nghiên cứu quân sự trong và ngoài nước xếp vào hàng những nhà chỉ huy chiến tranh nhân dân xuất sắc nhất thế kỷ XX. Các công trình sử học quốc tế cũng phân tích sâu mối quan hệ phối hợp và khác biệt quan điểm chiến thuật trong nội bộ lãnh đạo Hà Nội ở một số thời điểm của giai đoạn 1964–1968 — nội dung cần tiếp tục đối chiếu thêm các nguồn lưu trữ giải mật.',
    sourceIds: [
      'src-luutruqg-1945',
      'src-hiepdinh-geneve-paris',
      'src-viensuhoc-lsvn',
      'src-tapchi-ncls',
    ],
    relatedArticleIds: ['art-ch10'],
  },
];

export const MODERN_EVENTS: EventRecord[] = [
  {
    id: 'evt-nha-ho-cai-cach-1400',
    title: 'Nhà Hồ thành lập và Chương trình cải cách Đại Ngu',
    dateLabel: '1400–1407',
    sortYear: 1400,
    periodId: 'ch-06',
    location: 'Thành Tây Đô (Thanh Hóa) và Đông Đô (Thăng Long)',
    domains: ['Chính trị & Nhà nước', 'Kinh tế & Thương mại', 'Xã hội & Pháp luật'],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Hồ Quý Ly lên ngôi hoàng đế, đổi quốc hiệu thành Đại Ngu và triển khai chương trình cải cách toàn diện nhất thời trung đại: tiền giấy Thông bảo hội sao, hạn điền, hạn nô, cải cách khoa cử và đề cao chữ Nôm.',
    significance:
      'Đánh dấu nỗ lực táo bạo nhằm chuyển đổi Đại Việt từ chế độ quân chủ quý tộc điền trang nhà Trần sang mô hình tập quyền quan liêu, dù chưa kịp phát huy hiệu quả dài hạn do sức ép nội bộ và họa xâm lược.',
    figureIds: ['fig-ho-quy-ly'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch06',
  },
  {
    id: 'evt-minh-thuoc-1407',
    title: 'Quân Minh xâm lược và Thời kỳ Minh thuộc',
    dateLabel: '1407–1427',
    sortYear: 1407,
    periodId: 'ch-06',
    location: 'Toàn lãnh thổ Đại Việt (Quận Giao Chỉ)',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Văn hóa & Tôn giáo', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Lấy cớ "phù Trần diệt Hồ", nhà Minh đưa đại quân do Trương Phụ và Mộc Thạnh chỉ huy đánh bại nhà Hồ năm 1407, xóa quốc hiệu, sáp nhập Đại Việt thành quận Giao Chỉ và tiến hành chính sách đồng hóa văn hóa – bóc lột tài nguyên khắc nghiệt.',
    significance:
      'Gây tổn thất nặng nề cho di sản thư tịch thời Lý – Trần, nhưng chính ách cai trị hà khắc này lại tôi luyện ý thức độc lập dân tộc mạnh mẽ, thôi thúc các cuộc khởi nghĩa Hậu Trần và đỉnh cao là Lam Sơn.',
    figureIds: ['fig-ho-quy-ly', 'fig-le-loi'],
    sourceIds: ['src-dvsktt', 'src-binhngo-daicao', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch06',
  },
  {
    id: 'evt-khoi-nghia-lam-son-1418',
    title: 'Khởi nghĩa Lam Sơn và Hội thề Đông Quan',
    dateLabel: '1418–1427',
    sortYear: 1418,
    periodId: 'ch-06',
    location: 'Lam Sơn (Thanh Hóa), Nghệ An, Tốt Động – Chúc Động, Chi Lăng – Xương Giang, Đông Quan',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Ngoại giao & Hội nhập', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Cuộc chiến tranh giải phóng dân tộc do Lê Lợi và Nguyễn Trãi lãnh đạo kéo dài 10 năm, kết thúc bằng chiến thắng Tốt Động – Chúc Động (1426), Chi Lăng – Xương Giang (1427) và Hội thề Đông Quan buộc quân Minh rút về nước.',
    significance:
      'Chấm dứt hoàn toàn 20 năm đô hộ của nhà Minh, khôi phục nền độc lập Đại Việt, sản sinh Bình Ngô đại cáo (1428) và mở ra vương triều Lê sơ thịnh trị.',
    figureIds: ['fig-le-loi', 'fig-nguyen-trai'],
    sourceIds: ['src-dvsktt', 'src-binhngo-daicao', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch06',
  },
  {
    id: 'evt-luat-hong-duc-1483',
    title: 'Ban hành Quốc triều hình luật (Bộ luật Hồng Đức) & Cải cách Lê Thánh Tông',
    dateLabel: '1460–1497 (tập đại thành 1483)',
    sortYear: 1483,
    periodId: 'ch-07',
    location: 'Kinh đô Thăng Long và 13 đạo thừa tuyên Đại Việt',
    domains: ['Xã hội & Pháp luật', 'Chính trị & Nhà nước', 'Văn hóa & Tôn giáo'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Dưới triều Lê Thánh Tông, bộ máy quân chủ quan liêu tập quyền được hoàn thiện cùng việc ban hành Quốc triều hình luật gồm 722 điều, kết hợp khuôn mẫu pháp chế Đông Á với nhiều quy định tiến bộ mang đậm bản sắc Việt.',
    significance:
      'Trở thành đỉnh cao lập pháp của lịch sử quân chủ Việt Nam, đặc biệt ở việc bảo vệ quyền sở hữu tài sản và thừa kế của phụ nữ, bảo vệ sản xuất nông nghiệp và kỷ cương hành chính.',
    figureIds: ['fig-le-thanh-tong'],
    sourceIds: ['src-hongduc-quocluat', 'src-dvsktt', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch07',
  },
  {
    id: 'evt-nam-bac-trieu-1527',
    title: 'Nhà Mạc thành lập và Cục diện Nam – Bắc triều',
    dateLabel: '1527–1592',
    sortYear: 1527,
    periodId: 'ch-07',
    location: 'Thăng Long (Bắc triều) và vùng Thanh – Nghệ (Nam triều)',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Kinh tế & Thương mại'],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Mạc Đăng Dung lập nhà Mạc năm 1527 khi nhà Lê sơ suy tàn; từ 1533 Nguyễn Kim rồi Trịnh Kiểm dựng thế lực Lê trung hưng đối đầu, dẫn tới gần 60 năm nội chiến Nam – Bắc triều cho đến khi họ Trịnh chiếm lại Thăng Long năm 1592.',
    significance:
      'Khởi đầu chu kỳ phân quyền và nội chiến kéo dài hơn hai thế kỷ, nhưng đồng thời phá vỡ sự độc tôn cứng nhắc của kinh tế tiểu nông khép kín, tạo điều kiện cho kinh tế hàng hóa và văn hóa dân gian khởi sắc.',
    figureIds: ['fig-mac-dang-dung', 'fig-nguyen-hoang'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch07',
  },
  {
    id: 'evt-trinh-nguyen-phan-tranh-1627',
    title: 'Trịnh – Nguyễn phân tranh và Tiến trình mở cõi Phương Nam',
    dateLabel: '1627–1672 (chia cắt đến 1774)',
    sortYear: 1627,
    periodId: 'ch-07',
    location: 'Sông Gianh – Lũy Thầy, Đàng Ngoài và Đàng Trong tới phủ Gia Định',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Kinh tế & Thương mại'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sau khi Nguyễn Hoàng xây dựng căn cứ Đàng Trong từ năm 1558, hai thế lực Chúa Trịnh và Chúa Nguyễn giao tranh 7 lần suốt 45 năm (1627–1672), hình thành thế chia cắt Đàng Ngoài – Đàng Trong song song với công cuộc mở mang vùng đất Nam Bộ (lập phủ Gia Định 1698).',
    significance:
      'Dù gây tổn thất nặng nề về nhân lực vì nội chiến, cục diện đa trung tâm đã thúc đẩy thương mại biển (Hội An, Phố Hiến), sự hình thành chữ Quốc ngữ và hoàn chỉnh dần không gian địa – văn hóa Việt Nam về phương Nam.',
    figureIds: ['fig-nguyen-hoang'],
    sourceIds: ['src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch07',
  },
  {
    id: 'evt-rach-gam-xoai-mut-1785',
    title: 'Chiến thắng Rạch Gầm – Xoài Mút',
    dateLabel: 'Tháng 1 năm 1785',
    sortYear: 1785,
    periodId: 'ch-08',
    location: 'Sông Tiền (đoạn Rạch Gầm – Xoài Mút, tỉnh Tiền Giang ngày nay)',
    domains: ['Quân sự & Bảo vệ lãnh thổ'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nguyễn Huệ bố trí trận địa phục kích thủy – bộ kết hợp hỏa công trên sông Tiền, tiêu diệt phần lớn lực lượng khoảng 5 vạn quân Xiêm do Nguyễn Ánh cầu viện kéo vào vùng Gia Định.',
    significance:
      'Đập tan ý đồ can thiệp quân sự của vương quốc Xiêm vào vùng Nam Bộ, khẳng định năng lực bảo vệ chủ quyền phương Nam của phong trào Tây Sơn và tài năng quân sự kiệt xuất của Nguyễn Huệ.',
    figureIds: ['fig-nguyen-hue', 'fig-nguyen-anh'],
    sourceIds: ['src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    articleId: 'art-ch08',
  },
  {
    id: 'evt-ngoc-hoi-dong-da-1789',
    title: 'Đại thắng Ngọc Hồi – Đống Đa (Tết Kỷ Dậu)',
    dateLabel: 'Tháng 1 năm 1789',
    sortYear: 1789,
    periodId: 'ch-08',
    location: 'Hà Hồi, Ngọc Hồi, Khương Thượng – Đống Đa và Kinh thành Thăng Long',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sau khi lên ngôi Hoàng đế Quang Trung tại Phú Xuân cuối năm 1788, Nguyễn Huệ hành quân thần tốc ra Bắc và chỉ trong 5 ngày Tết Kỷ Dậu đã đánh tan 29 vạn quân Thanh do Tôn Sĩ Nghị chỉ huy, giải phóng Thăng Long.',
    significance:
      'Một trong những chiến công chống ngoại xâm nhanh gọn và oanh liệt nhất lịch sử dân tộc, bảo vệ vững chắc nền độc lập của Đại Việt trước đế chế Mãn Thanh đang ở giai đoạn cường thịnh.',
    figureIds: ['fig-nguyen-hue'],
    sourceIds: ['src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    articleId: 'art-ch08',
  },
  {
    id: 'evt-thanh-lap-nha-nguyen-1802',
    title: 'Nguyễn Ánh lên ngôi Gia Long, thành lập Vương triều Nguyễn',
    dateLabel: '1802 (quốc hiệu Việt Nam năm 1804)',
    sortYear: 1802,
    periodId: 'ch-08',
    location: 'Kinh đô Phú Xuân (Huế) và toàn cõi Việt Nam',
    domains: ['Chính trị & Nhà nước', 'Xã hội & Pháp luật', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Sau khi đánh bại triều Tây Sơn suy yếu, Nguyễn Ánh lên ngôi Hoàng đế Gia Long tại Phú Xuân năm 1802, đặt quốc hiệu Việt Nam năm 1804, xác lập quyền quản lý trên một dải lãnh thổ thống nhất hoàn chỉnh từ Bắc chí Nam.',
    significance:
      'Khép lại hơn hai thế kỷ chia cắt và nội chiến, định hình khung lãnh thổ và tên gọi Việt Nam hiện đại, mở ra triều đại quân chủ cuối cùng trong lịch sử dân tộc.',
    figureIds: ['fig-nguyen-anh'],
    sourceIds: ['src-chauban-nguyen', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch08',
  },
  {
    id: 'evt-cai-cach-minh-mang-1831',
    title: 'Cải cách hành chính toàn quốc thời Minh Mạng',
    dateLabel: '1831–1832',
    sortYear: 1831,
    periodId: 'ch-08',
    location: 'Toàn quốc (30 tỉnh và phủ Thừa Thiên)',
    domains: ['Chính trị & Nhà nước', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Hoàng đế Minh Mạng bãi bỏ chế độ tổng trấn ở Bắc Thành và Gia Định Thành, tổ chức lại cả nước thành 30 tỉnh (sau là 31 đơn vị cấp tỉnh cùng phủ Thừa Thiên) dưới sự điều hành trực tiếp của triều đình trung ương Huế.',
    significance:
      'Xác lập hệ thống quản trị hành chính thống nhất xuyên suốt từ trung ương đến địa phương, để lại dấu ấn lâu dài lên cấu trúc phân chia tỉnh thành Việt Nam cho đến thời hiện đại.',
    figureIds: ['fig-minh-mang'],
    sourceIds: ['src-chauban-nguyen', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch08',
  },
  {
    id: 'evt-phap-tan-cong-da-nang-1858',
    title: 'Liên quân Pháp – Tây Ban Nha tấn công Đà Nẵng',
    dateLabel: 'Ngày 1/9/1858',
    sortYear: 1858,
    periodId: 'ch-09',
    location: 'Bán đảo Sơn Trà, vịnh Đà Nẵng',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Lấy cớ triều đình Tự Đức cấm đạo và sát hại giáo sĩ, liên quân Pháp – Tây Ban Nha nổ súng đánh chiếm bán đảo Sơn Trà, mở màn cuộc chiến tranh xâm lược thực dân của đế quốc Pháp tại Việt Nam.',
    significance:
      'Mốc mở đầu thời kỳ cận đại đầy biến động, đặt vương triều Nguyễn trước thách thức sinh tử của chủ nghĩa tư bản thực dân công nghiệp phương Tây.',
    figureIds: ['fig-minh-mang'],
    sourceIds: ['src-phapthuoc-nghiencuu', 'src-chauban-nguyen', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch09',
  },
  {
    id: 'evt-hoa-uoc-patenotre-1884',
    title: 'Hòa ước Patenôtre xác lập chế độ bảo hộ của Pháp',
    dateLabel: 'Ngày 6/6/1884',
    sortYear: 1884,
    periodId: 'ch-09',
    location: 'Kinh thành Huế',
    domains: ['Ngoại giao & Hội nhập', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sau khi chiếm toàn bộ Nam Kỳ (1862–1867), đánh Bắc Kỳ (1873, 1882) và cửa biển Thuận An (1883), Pháp buộc triều đình Huế ký Hòa ước Patenôtre, thừa nhận quyền bảo hộ của Pháp ở Bắc Kỳ và Trung Kỳ.',
    significance:
      'Chấm dứt về mặt pháp lý quốc tế nền độc lập của nhà nước quân chủ nhà Nguyễn, chia cắt Việt Nam thành ba chế độ cai trị (Nam Kỳ thuộc địa; Bắc Kỳ và Trung Kỳ bảo hộ) thuộc Liên bang Đông Dương.',
    figureIds: ['fig-phan-boi-chau', 'fig-phan-chau-trinh'],
    sourceIds: ['src-phapthuoc-nghiencuu', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch09',
  },
  {
    id: 'evt-can-vuong-dong-du-duy-tan-1885',
    title: 'Từ Phong trào Cần Vương đến Đông Du và Duy Tân',
    dateLabel: '1885–1908',
    sortYear: 1885,
    periodId: 'ch-09',
    location: 'Trung Kỳ, Bắc Kỳ, Đông Kinh (Hà Nội) và Nhật Bản',
    domains: ['Chính trị & Nhà nước', 'Văn hóa & Tôn giáo', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Chuỗi phong trào yêu nước chuyển tiếp từ vũ trang trung quân cứu nước (Cần Vương 1885–1896) sang hai khuynh hướng dân chủ – canh tân hiện đại đầu thế kỷ XX do Phan Bội Châu (Đông Du) và Phan Châu Trinh (Duy Tân, Đông Kinh Nghĩa Thục) dẫn dắt.',
    significance:
      'Thể hiện tinh thần bất khuất và cuộc tìm tòi đường lối cứu nước sâu sắc của trí thức Việt Nam, đặt nền tảng nhận thức hiện đại về quốc dân, dân quyền và giáo dục chữ Quốc ngữ.',
    figureIds: ['fig-phan-boi-chau', 'fig-phan-chau-trinh'],
    sourceIds: ['src-phapthuoc-nghiencuu', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch09',
  },
  {
    id: 'evt-thanh-lap-dcsvn-1930',
    title: 'Thành lập Đảng Cộng sản Việt Nam',
    dateLabel: 'Ngày 3/2/1930',
    sortYear: 1930,
    periodId: 'ch-09',
    location: 'Cửu Long (Hương Cảng / Hồng Kông)',
    domains: ['Chính trị & Nhà nước', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Dưới sự chủ trì của Nguyễn Ái Quốc, các tổ chức cộng sản trong nước hợp nhất thành Đảng Cộng sản Việt Nam và thông qua Chánh cương vắn tắt, Sách lược vắn tắt xác định mục tiêu độc lập dân tộc gắn liền với giải phóng xã hội.',
    significance:
      'Chấm dứt cuộc khủng hoảng về đường lối và giai cấp lãnh đạo kéo dài nhiều thập kỷ trong phong trào giải phóng dân tộc, mở ra giai đoạn vận động cách mạng có tổ chức chặt chẽ dẫn tới năm 1945.',
    figureIds: ['fig-ho-chi-minh'],
    sourceIds: ['src-phapthuoc-nghiencuu', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch09',
  },
  {
    id: 'evt-cach-mang-thang-tam-1945',
    title: 'Cách mạng tháng Tám và Tuyên ngôn Độc lập 2/9/1945',
    dateLabel: 'Tháng 8 – ngày 2/9/1945',
    sortYear: 1945,
    periodId: 'ch-10',
    location: 'Toàn quốc và Quảng trường Ba Đình (Hà Nội)',
    domains: ['Chính trị & Nhà nước', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Chớp thời cơ phát xít Nhật đầu hàng Đồng minh, Mặt trận Việt Minh lãnh đạo Tổng khởi nghĩa giành chính quyền trên cả nước; vua Bảo Đại thoái vị và Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    significance:
      'Chấm dứt hơn 80 năm thống trị thực dân và chế độ quân chủ kéo dài hàng thiên niên kỷ, mở ra kỷ nguyên nhà nước cộng hòa độc lập trong lịch sử Việt Nam hiện đại.',
    figureIds: ['fig-ho-chi-minh', 'fig-vo-nguyen-giap'],
    sourceIds: ['src-luutruqg-1945', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    articleId: 'art-ch10',
  },
  {
    id: 'evt-hiep-dinh-geneve-1954',
    title: 'Chiến thắng Điện Biên Phủ và Hiệp định Genève',
    dateLabel: 'Tháng 5 – tháng 7 năm 1954',
    sortYear: 1954,
    periodId: 'ch-10',
    location: 'Điện Biên Phủ và Genève (Thụy Sĩ)',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Thắng lợi quyết định tại Điện Biên Phủ (7/5/1954) buộc Pháp ký Hiệp định Genève (20–21/7/1954) chấm dứt chiến tranh Đông Dương lần thứ nhất, công nhận độc lập – chủ quyền nhưng lập giới tuyến quân sự tạm thời ở vĩ tuyến 17.',
    significance:
      'Giải phóng hoàn toàn miền Bắc và làm rung chuyển hệ thống thuộc địa toàn cầu, nhưng việc trì hoãn tổng tuyển cử thống nhất năm 1956 đã đẩy Việt Nam vào tâm điểm đối đầu Chiến tranh Lạnh suốt 21 năm tiếp theo.',
    figureIds: ['fig-ho-chi-minh', 'fig-vo-nguyen-giap'],
    sourceIds: ['src-hiepdinh-geneve-paris', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch10',
  },
  {
    id: 'evt-hiep-dinh-paris-1973',
    title: 'Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam',
    dateLabel: 'Ngày 27/1/1973',
    sortYear: 1973,
    periodId: 'ch-10',
    location: 'Paris (Cộng hòa Pháp)',
    domains: ['Ngoại giao & Hội nhập', 'Quân sự & Bảo vệ lãnh thổ'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sau gần 5 năm đàm phán song song với các chiến dịch quân sự ác liệt, bốn bên ký Hiệp định Paris buộc Hoa Kỳ tôn trọng các quyền dân tộc cơ bản của Việt Nam và rút toàn bộ quân viễn chinh khỏi miền Nam.',
    significance:
      'Tạo ra bước ngoặt chiến lược quyết định về tương quan lực lượng trên chiến trường miền Nam, trực tiếp mở đường cho tiến trình kết thúc chiến tranh hai năm sau đó.',
    figureIds: ['fig-vo-nguyen-giap'],
    sourceIds: ['src-hiepdinh-geneve-paris', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch10',
  },
  {
    id: 'evt-thong-nhat-dat-nuoc-1975',
    title: 'Chiến dịch Hồ Chí Minh và Thống nhất đất nước',
    dateLabel: 'Ngày 30/4/1975 – tháng 7/1976',
    sortYear: 1975,
    periodId: 'ch-10',
    location: 'Sài Gòn – Gia Định và toàn quốc',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Cuộc Tổng tiến công mùa Xuân 1975 kết thúc bằng Chiến dịch Hồ Chí Minh ngày 30/4/1975 chấm dứt 21 năm chia cắt; đến tháng 4–7/1976, Tổng tuyển cử toàn quốc thống nhất nhà nước với quốc hiệu Cộng hòa Xã hội Chủ nghĩa Việt Nam.',
    significance:
      'Khép lại ba thập kỷ chiến tranh liên miên (1945–1975), hoàn thành thống nhất lãnh thổ và mở ra giai đoạn hàn gắn, tái thiết đất nước đầy thử thách thời hậu chiến.',
    figureIds: ['fig-vo-nguyen-giap'],
    sourceIds: ['src-viensuhoc-lsvn', 'src-hiepdinh-geneve-paris'],
    articleId: 'art-ch10',
  },
  {
    id: 'evt-cong-cuoc-doi-moi-1986',
    title: 'Đại hội VI và Khởi xướng Công cuộc Đổi Mới',
    dateLabel: 'Tháng 12/1986 – nay (cập nhật 2026-12)',
    sortYear: 1986,
    periodId: 'ch-10',
    location: 'Hà Nội và trên phạm vi toàn quốc',
    domains: ['Kinh tế & Thương mại', 'Ngoại giao & Hội nhập', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'needs_primary_check',
    summary:
      'Trước khủng hoảng kinh tế – xã hội trầm trọng của mô hình bao cấp, Đại hội VI (12/1986) quyết định chuyển sang nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có quản lý của nhà nước và mở rộng hội nhập quốc tế.',
    significance:
      'Đưa Việt Nam thoát khỏi khủng hoảng và bao vây cấm vận, gia nhập ASEAN (1995), WTO (2007), giảm nghèo sâu rộng và vươn lên thành nền kinh tế hội nhập năng động ở Đông Nam Á (mốc tổng hợp nghiên cứu đến 2026-12).',
    figureIds: [],
    sourceIds: ['src-doimoi-1986', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch10',
  },
];

export const MODERN_ARTICLES: ArticleRecord[] = [
  {
    id: 'art-ch06',
    slug: 'nha-ho-minh-thuoc-va-khoi-nghia-lam-son',
    periodId: 'ch-06',
    title: 'Nhà Hồ, Thời kỳ Minh thuộc và Cuộc Khởi nghĩa Lam Sơn (1400–1428)',
    subtitle:
      'Từ chương trình cải cách đầy tranh cãi của Hồ Quý Ly đến cuộc chiến tranh giải phóng dân tộc và tuyên ngôn chủ quyền Đại Việt thế kỷ XV',
    timeframe: '1400–1428',
    location: 'Thành Tây Đô (Thanh Hóa), Đông Quan (Thăng Long), Lam Sơn, Nghệ An và toàn lãnh thổ Đại Việt',
    domains: [
      'Chính trị & Nhà nước',
      'Quân sự & Bảo vệ lãnh thổ',
      'Kinh tế & Thương mại',
      'Văn hóa & Tôn giáo',
      'Ngoại giao & Hội nhập',
    ],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    verificationNote:
      'Diễn biến quân sự giai đoạn 1400–1428 được xác nhận rộng rãi qua Đại Việt sử ký toàn thư, Lam Sơn thực lục và Bình Ngô đại cáo. Riêng việc đánh giá động cơ chính trị và hiệu quả cải cách Hồ Quý Ly vẫn tồn tại nhiều cách tiếp cận khác nhau giữa chính sử Nho giáo truyền thống và sử học hiện đại.',
    readingTimeMinutes: 14,
    wordCount: 3085,
    updatedAt: '2026-12-01',
    abstract:
      'Hai mươi tám năm đầu thế kỷ XV (1400–1428) là một trong những khúc quanh dữ dội nhất của lịch sử trung đại Việt Nam: sự chuyển giao đầy sóng gió từ nhà Trần sang nhà Hồ với chương trình cải cách táo bạo của Hồ Quý Ly, thảm họa mất nước và hai mươi năm Minh thuộc khốc liệt, rồi cuộc hồi sinh ngoạn mục của dân tộc qua Khởi nghĩa Lam Sơn do Lê Lợi và Nguyễn Trãi lãnh đạo.',
    archivalPlate: {
      catalogCode: 'VN-CH06-1428',
      title: 'Bình Ngô đại cáo và Dấu ấn Thế kỷ XV',
      eraLabel: '1400 – 1428 (Nhà Hồ – Minh thuộc – Lam Sơn)',
      locationLabel: 'Tây Đô – Lam Sơn – Đông Quan',
      caption:
        'Bản sơ đồ lưu trữ hệ thống hóa quá trình chuyển tiếp từ cuộc cải cách tập quyền Đại Ngu, giai đoạn đô hộ quận Giao Chỉ đến bước ngoặt giải phóng dân tộc tại Hội thề Đông Quan.',
      attributionNote:
        'Tổng hợp đối chiếu danh mục từ Đại Việt sử ký toàn thư, Lam Sơn thực lục và Bộ Lịch sử Việt Nam (Viện Sử học). Không sử dụng hình ảnh phục dựng chưa kiểm chứng.',
      motif: 'edict',
    },
    sections: [
      {
        key: 'overview',
        title: 'Tổng quan',
        paragraphs: [
          'Giai đoạn 1400–1428 dù chỉ kéo dài chưa đầy ba thập kỷ nhưng chứa đựng mật độ biến cố cấu trúc dày đặc bậc nhất lịch sử quân chủ Việt Nam. Trong khoảng thời gian ngắn ngủi này, quốc gia Đại Việt lần lượt trải qua ba trạng thái đối lập nhau: một cuộc thử nghiệm cải cách toàn diện nhưng đứt gãy dưới triều Hồ (1400–1407), một thời kỳ bị sáp nhập hành chính và đồng hóa văn hóa khốc liệt dưới ách đô hộ nhà Minh (1407–1427), và một cuộc chiến tranh giải phóng dân tộc toàn dân kết hợp nghệ thuật ngoại giao kiệt xuất làm nên thắng lợi của Khởi nghĩa Lam Sơn (1418–1427).',
          'Nhìn ở tầm dài hạn, khúc quanh đầu thế kỷ XV không đơn thuần là sự thay đổi vương triều mà là cuộc chuyển đổi mô hình nhà nước. Chế độ quân chủ quý tộc thân tộc gắn với Phật giáo và điền trang thái ấp của thời Lý – Trần đã đi tới giới hạn lịch sử; những gì Hồ Quý Ly cố gắng phá vỡ một cách đột ngột và những gì thời Minh thuộc áp đặt bằng bạo lực sau đó đã tạo nên bối cảnh trực tiếp để nhà Lê sơ (từ năm 1428) tái cấu trúc Đại Việt theo hướng nhà nước quân chủ quan liêu Nho giáo tập quyền.',
        ],
        keyPoints: [
          'Ba chặng biến cố liên hoàn: Cải cách Nhà Hồ (1400–1407), Minh thuộc (1407–1427) và Khởi nghĩa Lam Sơn (1418–1427).',
          'Đánh dấu bước chuyển cấu trúc từ nhà nước quân chủ quý tộc Lý – Trần sang nhà nước quân chủ quan liêu tập quyền Lê sơ.',
        ],
      },
      {
        key: 'context',
        title: 'Bối cảnh lịch sử',
        paragraphs: [
          'Nửa sau thế kỷ XIV, sau hào quang ba lần đánh bại đế chế Nguyên – Mông, vương triều Trần bước vào chu kỳ suy thoái toàn diện. Nội bộ hoàng tộc mất dần kỷ cương kể từ sau triều Trần Minh Tông; tầng lớp quý tộc vương hầu chiếm hữu ruộng đất quy mô lớn dưới dạng điền trang và nuôi đông đảo nô tỳ, khiến quỹ ruộng công làng xã bị thu hẹp nghiêm trọng. Đời sống nông dân tự do rơi vào cảnh bần cùng hóa vì mất mùa, vỡ đê liên tiếp và thuế dịch nặng nề, làm bùng phát hàng loạt cuộc nổi dậy của nông dân và nô tỳ như khởi nghĩa Ngô Bệ, Nguyễn Thanh, Phạm Sư Ôn.',
          'Trên bình diện khu vực, Đại Việt chịu sức ép kép từ cả hai đầu biên giới. Ở phía Nam, vương quốc Chiêm Thành dưới sự lãnh đạo của Chế Bồng Nga nhiều lần tiến công ra tận kinh đô Thăng Long, làm kiệt quệ quân lực và uy tín của triều đình Trần. Ở phía Bắc, năm 1368 nhà Minh do Chu Nguyên Chương sáng lập đã lật đổ nhà Nguyên, nhanh chóng củng cố quyền lực và đến thời Minh Thành Tổ (Chu Đệ) bước vào giai đoạn bành trướng mạnh mẽ cả trên bộ lẫn trên biển (tiêu biểu là các chuyến hải hành của Trịnh Hòa), đặt Đại Việt trước nguy cơ can thiệp trực tiếp.',
        ],
      },
      {
        key: 'deep_causes',
        title: 'Nguyên nhân sâu xa',
        paragraphs: [
          'Sự sụp đổ của nhà Trần và sự xuất hiện của chương trình cải cách Hồ Quý Ly bắt nguồn từ mâu thuẫn cấu trúc giữa chế độ điền trang – nô tỳ với yêu cầu tồn tại của một nhà nước tập quyền có năng lực huy động nguồn lực quốc phòng. Khi phần lớn ruộng đất và sức lao động nằm trong tay các vương hầu họ Trần, ngân khố trung ương suy kiệt, quân đội không đủ nhân lực bổ sung, và hệ thống quan lại thân tộc không còn đáp ứng được nhu cầu quản trị một xã hội đã phân hóa sâu sắc hơn nhiều so với thế kỷ XIII.',
          'Về phía cuộc xâm lược của nhà Minh năm 1406–1407, động lực sâu xa không nằm ở danh nghĩa đạo lý "phù Trần diệt Hồ" mà xuất phát từ tham vọng khôi phục biên cương thời Hán – Đường của Minh Thành Tổ và nhu cầu kiểm soát cửa ngõ kinh tế – chiến lược dẫn xuống Đông Nam Á. Trong khi đó, nguyên nhân sâu xa làm nên sức sống bền bỉ của các cuộc khởi nghĩa chống Minh (từ Hậu Trần đến Lam Sơn) chính là nền tảng bản sắc văn hóa và ý thức độc lập đã được hun đúc suốt gần năm thế kỷ tự chủ kể từ Ngô Quyền đến nhà Trần.',
        ],
      },
      {
        key: 'direct_causes',
        title: 'Nguyên nhân trực tiếp',
        paragraphs: [
          'Năm 1400, sau khi từng bước thâu tóm binh quyền và dời kinh đô vào thành đá Tây Đô (Thanh Hóa) năm 1397, Hồ Quý Ly phế truất Trần Thiếu Đế, lập ra triều Hồ với quốc hiệu Đại Ngu. Hành động phế lập này tạo ra sự rạn nứt nghiêm trọng trong tầng lớp cựu thần và sĩ phu trung thành với họ Trần. Lợi dụng biến cố Trần Thiêm Bình (một người tự xưng con cháu nhà Trần sang cầu cứu nhà Minh và bị quân Hồ chặn giết khi hộ tống về nước năm 1406), Minh Thành Tổ lập tức phát động chiến dịch quy mô lớn với danh nghĩa "hưng diệt kế tuyệt".',
          'Sau khi đánh bại nhà Hồ năm 1407, chính quyền đô hộ nhà Minh lập quận Giao Chỉ, phản bội lời hứa tìm con cháu họ Trần và áp đặt chế độ khai thác bóc lột cùng chính sách hủy diệt văn hóa bản địa. Sự đàn áp tàn khốc đó, kết hợp với việc vơ vét nhân tài và tài nguyên, đã đẩy toàn bộ các tầng lớp xã hội — từ hào trưởng địa phương, trí thức Nho học đến nông dân nghèo — vào thế không còn lựa chọn nào khác ngoài vũ trang đứng dậy, trực tiếp dẫn tới Hội thề Lũng Nhai (1416) và cuộc khởi nghĩa Lam Sơn (1418).',
        ],
      },
      {
        key: 'actors',
        title: 'Nhân vật & Lực lượng chủ đạo',
        paragraphs: [
          'Hồ Quý Ly là trung tâm của nửa đầu giai đoạn với bản lĩnh cải cách quyết đoán và tầm nhìn vượt khỏi khuôn khổ Nho giáo bảo thủ đương thời, cùng con trai là Hồ Hán Thương (người kế vị) và Hồ Nguyên Trừng (nhà chế tạo vũ khí tài năng — người sau này dù bị bắt sang Minh vẫn nổi tiếng về kỹ thuật hỏa khí). Tuy nhiên, cơ sở xã hội ủng hộ nhà Hồ lại mỏng yếu vì cải cách của họ đụng chạm cùng lúc đến lợi ích quý tộc cũ lẫn đời sống tiền tệ của dân chúng.',
          'Trong giai đoạn kháng chiến chống Minh, lực lượng tiên phong đầu tiên là các quý tộc nhà Hậu Trần (Trần Ngỗi, Trần Quý Khoáng) cùng các danh tướng Đặng Tất, Đặng Dung, Nguyễn Cảnh Chân — những người giữ ngọn lửa kháng chiến nhưng thất bại do nội bộ chia rẽ và thiếu chiến lược căn cứ địa dài hơi. Đến Khởi nghĩa Lam Sơn, trung tâm quy tụ chuyển sang tầng lớp hào trưởng địa phương và trí thức yêu nước mà đại diện kiệt xuất là Lê Lợi (nhà tổ chức kiên định, biết lắng nghe và dùng người), Nguyễn Trãi (bộ óc tư tưởng, văn hóa và ngoại giao), cùng các danh tướng Nguyễn Chích, Lê Lai, Đinh Liệt, Phạm Văn Xảo, Trần Nguyên Hãn và hàng vạn nghĩa quân nông dân.',
        ],
      },
      {
        key: 'chronology',
        title: 'Diễn biến chính',
        paragraphs: [
          'Giai đoạn 1396–1406 chứng kiến chuỗi cải cách dồn dập của Hồ Quý Ly: phát hành tiền giấy Thông bảo hội sao (1396), ban hành phép hạn điền (1397), xây thành Tây Đô (1397), lên ngôi lập nhà Hồ (1400), ban hành phép hạn nô (1401), chỉnh đốn thuế khóa, mở rộng chữ Nôm và bổ sung môn toán trong khoa cử. Cuối năm 1406, đại quân Minh do Trương Phụ và Mộc Thạnh chỉ huy tràn qua biên giới; phòng tuyến sông Hồng và thành Đa Bang bị chọc thủng đầu năm 1407, cha con Hồ Quý Ly rút chạy vào phía Nam và bị bắt tại cửa biển Kỳ La (Hà Tĩnh) tháng 5/1407.',
          'Từ năm 1407 đến 1413, các cuộc khởi nghĩa của nhà Hậu Trần nổ ra mạnh mẽ (đỉnh cao là chiến thắng Bô Cô năm 1408) nhưng dần bị dập tắt. Đầu năm 1418, Lê Lợi dựng cờ khởi nghĩa tại Lam Sơn (Thanh Hóa). Giai đoạn 1418–1423 là thời kỳ cực kỳ gian khổ khi nghĩa quân nhiều lần phải rút lên núi Chí Linh, thậm chí tạm hòa hoãn với quân Minh (1423–1424) để củng cố lực lượng. Cuối năm 1424, thực hiện kế sách của Nguyễn Chích, nghĩa quân bất ngờ tiến đánh Nghệ An lập vùng giải phóng chiến lược, rồi nhanh chóng làm chủ từ Thanh Hóa đến Thuận Hóa (1425).',
          'Tháng 9/1426, Lê Lợi chia quân tiến ra Bắc Hà, giành đại thắng Tốt Động – Chúc Động (tháng 11/1426) trước chủ lực của tổng binh Vương Thông và siết chặt vòng vây thành Đông Quan. Tháng 10/1427, trước hai đạo viện binh lớn của nhà Minh do Liễu Thăng và Mộc Thạnh chỉ huy, nghĩa quân tổ chức chiến dịch Chi Lăng – Xương Giang tiêu diệt Liễu Thăng và đánh tan đạo quân chủ lực của địch, buộc Mộc Thạnh rút chạy. Tháng 12/1427, Vương Thông ký Hội thề Đông Quan rút toàn bộ quân về nước. Tháng 4/1428, Lê Lợi lên ngôi Hoàng đế (Lê Thái Tổ), Nguyễn Trãi soạn Bình Ngô đại cáo công bố nền độc lập mới.',
        ],
      },
      {
        key: 'analysis',
        title: 'Phân tích chuyên sâu & Quyết định bước ngoặt',
        paragraphs: [
          'Điểm đối lập sâu sắc nhất của giai đoạn này nằm ở cách xử lý bài toán "lòng dân" giữa nhà Hồ và Khởi nghĩa Lam Sơn. Chương trình cải cách của Hồ Quý Ly về bản chất cấu trúc là có tầm nhìn tiến bộ: hạn điền và hạn nô đánh trúng căn bệnh phân tán quyền lực của điền trang quý tộc; đề cao chữ Nôm và tư duy thực học phản ánh ý thức tự cường văn hóa đáng nể. Tuy nhiên, việc ép buộc dùng tiền giấy Thông bảo hội sao khi chưa có nền kinh tế hàng hóa đủ sâu và thiếu bảo chứng tín nhiệm đã làm rối loạn trao đổi; đồng thời việc dựa quá nặng vào chiến tuyến cố thủ (thành Đa Bang, thành Tây Đô) thay vì chiến tranh nhân dân khiến quân Hồ nhanh chóng tan rã khi tuyến phòng ngự chính bị phá vỡ. Chính Hồ Nguyên Trừng từng thừa nhận điều cốt lõi trước cha mình: không sợ đánh, chỉ sợ lòng dân không theo.',
          'Ngược lại, thắng lợi của Khởi nghĩa Lam Sơn hội tụ ba quyết định chiến lược mẫu mực. Thứ nhất là bước ngoặt chuyển địa bàn từ Thanh Hóa vào Nghệ An năm 1424 theo hiến kế của Nguyễn Chích, giải quyết triệt để bài toán "đất đứng chân" để chuyển từ thế phòng ngự bị động sang phản công chiến lược. Thứ hai là quyết định "vây thành diệt viện" năm 1427: không đổ máu công phá thành Đông Quan kiên cố mà tập trung toàn lực tiêu diệt đạo viện binh quyết định của Liễu Thăng tại Chi Lăng – Xương Giang. Thứ ba là chiến lược "tâm công" và tư duy kết thúc chiến tranh của Nguyễn Trãi – Lê Lợi: tại Hội thề Đông Quan, nghĩa quân cấp thuyền bè, ngựa và lương thảo cho hàng vạn tù binh Minh rút về nước an toàn để giữ thể diện cho triều đình nhà Minh, qua đó đổi lấy nền hòa bình bền vững suốt nhiều thế kỷ ở biên giới phía Bắc.',
        ],
      },
      {
        key: 'outcomes',
        title: 'Kết quả trực tiếp',
        paragraphs: [
          'Hai mươi năm Minh thuộc để lại hậu quả vật chất và văn hóa cực kỳ nặng nề: phần lớn thư tịch cổ từ thời Lý – Trần bị nhà Minh tịch thu mang về Kim Lăng hoặc tiêu hủy theo lệnh đồng hóa văn hóa; dân số suy giảm và nền nông nghiệp bị tàn phá bởi chiến tranh và sưu thuế. Đây chính là lý do khiến nguồn sử liệu sơ cấp của Việt Nam trước thế kỷ XV còn lưu giữ được đến ngày nay vô cùng khan hiếm.',
          'Thắng lợi của Khởi nghĩa Lam Sơn cuối năm 1427 đã khôi phục hoàn toàn chủ quyền lãnh thổ Đại Việt, buộc triều đình nhà Minh phải công nhận vương triều mới và chấm dứt âm mưu quận huyện hóa Việt Nam. Vương triều Lê sơ ra đời năm 1428 nhanh chóng ổn định lại trật tự xã hội, giải ngũ bớt quân đội về làm ruộng, phục hồi đê điều, phân chia công điền và mở lại trường học – khoa cử.',
        ],
      },
      {
        key: 'long_term_impact',
        title: 'Hệ quả lâu dài',
        paragraphs: [
          'Cuộc khủng hoảng đầu thế kỷ XV đã định hình lại toàn bộ cấu trúc chính trị – tư tưởng của Việt Nam trong hơn bốn thế kỷ tiếp theo. Sau khi giai cấp quý tộc Trần và chế độ điền trang bị giải thể qua hai đợt biến động liên tiếp (cải cách Hồ Quý Ly và thời Minh thuộc), nhà Lê sơ xây dựng mô hình nhà nước quân chủ quan liêu tập quyền dựa trên tầng lớp địa chủ nhỏ – vừa và quan lại xuất thân từ khoa cử Nho học. Phật giáo không còn giữ vị trí quốc giáo chi phối triều chính như thời Lý – Trần mà nhường vai trò hệ tư tưởng chủ đạo cho Nho giáo.',
          'Bên cạnh đó, bản Bình Ngô đại cáo do Nguyễn Trãi soạn thảo đã nâng tầm học thuyết độc lập dân tộc của Việt Nam lên một trình độ lý luận hoàn chỉnh hơn nhiều so với bài thơ Nam quốc sơn hà thời Lý: lần đầu tiên chủ quyền quốc gia được định nghĩa đồng thời bằng năm trụ cột vững chắc là văn hiến lâu đời, cương vực địa lý rõ ràng, phong tục riêng biệt, lịch sử triều đại song hành với phương Bắc và hào kiệt đời nào cũng có.',
        ],
      },
      {
        key: 'significance',
        title: 'Ý nghĩa lịch sử',
        paragraphs: [
          'Giai đoạn 1400–1428 cung cấp một bài học lịch sử mang tính phổ quát về mối quan hệ giữa cải cách thể chế, đồng thuận xã hội và sức mạnh bảo vệ tổ quốc. Một cuộc cải cách dù đúng hướng về mặt kỹ thuật hành chính vẫn có thể thất bại thảm hại nếu thiếu nền tảng tín nhiệm xã hội và bị triển khai bằng mệnh lệnh hành chính cưỡng ép như trường hợp nhà Hồ.',
          'Đồng thời, cuộc Khởi nghĩa Lam Sơn chứng minh sức sống bền bỉ của cộng đồng dân tộc Việt Nam ngay cả trong những thời điểm đen tối nhất khi bộ máy nhà nước bị xóa sổ và di sản văn hóa bị hủy diệt. Sự kết hợp giữa ý chí quân sự kiên cường, tư tưởng "lấy đại nghĩa để thắng hung tàn, lấy chí nhân để thay cường bạo" và nhãn quan ngoại giao biết dừng đúng lúc của Lê Lợi – Nguyễn Trãi trở thành chuẩn mực kinh điển trong lịch sử chính trị – quân sự Việt Nam.',
        ],
      },
      {
        key: 'debates',
        title: 'Những điểm còn tranh luận học thuật',
        paragraphs: [
          'Trọng tâm tranh luận lâu dài nhất của giai đoạn này xoay quanh việc đánh giá Hồ Quý Ly và vương triều Hồ. Chính sử Nho giáo thời Lê sơ và triều Nguyễn (như Đại Việt sử ký toàn thư và Khâm định Việt sử Thông giám cương mục) chịu ảnh hưởng nặng của quan niệm "chính thống – danh phận", nên thường lên án Hồ Quý Ly là kẻ "soán nghịch" làm mất nước. Từ nửa sau thế kỷ XX đến nay, nhiều công trình trên Tạp chí Nghiên cứu Lịch sử và Viện Sử học đã đánh giá lại một cách biện chứng hơn: khẳng định cải cách của Hồ Quý Ly là nỗ lực tất yếu nhằm giải quyết khủng hoảng cuối thời Trần, nhưng vẫn tranh luận về mức độ tiến bộ thực tế của phép hạn điền, hạn nô (có thực sự giải phóng nông nô hay chỉ chuyển quyền kiểm soát từ quý tộc về tay nhà nước) và nguyên nhân chủ yếu khiến cuộc kháng chiến năm 1406–1407 thất bại nhanh chóng.',
          'Một vấn đề học thuật khác là việc đánh giá tác động gián tiếp của 20 năm Minh thuộc đối với cấu trúc văn hóa – thể chế thời Lê sơ. Một số học giả quốc tế cho rằng sự chuyển dịch mạnh sang mô hình Nho giáo Tống – Minh ở thế kỷ XV tại Đại Việt chịu ảnh hưởng một phần từ quá trình tiếp xúc hành chính và thư tịch thời Minh thuộc; trong khi nhiều sử gia trong nước nhấn mạnh đây chủ yếu là sự lựa chọn chủ động và tiếp biến có chọn lọc của triều đình Lê sơ (đặc biệt là Lê Thánh Tông) nhằm củng cố quyền lực nhà nước tập quyền tự chủ.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Góc nhìn đa chiều về Cải cách Hồ Quý Ly',
          body: 'Khi đọc các bộ chính sử cũ (Đại Việt sử ký toàn thư, Cương mục), người nghiên cứu cần tách bạch giữa dữ kiện hành chính được ghi chép với lời bình phẩm mang quan điểm chính thống Nho giáo khắt khe đối với nhà Hồ. Sử học hiện đại tiếp cận Hồ Quý Ly theo hai mặt đồng thời: ghi nhận tư duy cải cách táo bạo nhưng không phủ nhận sai lầm chính trị – xã hội dẫn tới thất bại năm 1407.',
        },
      },
    ],
    sourceIds: [
      'src-dvsktt',
      'src-kdvstgcm',
      'src-binhngo-daicao',
      'src-viensuhoc-lsvn',
      'src-tapchi-ncls',
    ],
    figureIds: ['fig-ho-quy-ly', 'fig-le-loi', 'fig-nguyen-trai'],
    eventIds: [
      'evt-nha-ho-cai-cach-1400',
      'evt-minh-thuoc-1407',
      'evt-khoi-nghia-lam-son-1418',
    ],
    relatedArticleIds: ['art-ch-05', 'art-ch07', 'art-ch08'],
  },
  {
    id: 'art-ch07',
    slug: 'le-so-bo-luat-hong-duc-va-trinh-nguyen-phan-tranh',
    periodId: 'ch-07',
    title: 'Từ Thịnh trị Lê Sơ và Bộ luật Hồng Đức đến Cục diện Trịnh – Nguyễn và Tiến trình Phương Nam',
    subtitle:
      'Đỉnh cao pháp chế thế kỷ XV, vai trò lịch sử của nhà Mạc, sự chia cắt Đàng Ngoài – Đàng Trong và công cuộc mở rộng không gian lãnh thổ – văn hóa Đại Việt',
    timeframe: '1428–1771',
    location: 'Thăng Long, Thanh – Nghệ, Phố Hiến, Thuận Hóa, Hội An và phủ Gia Định',
    domains: [
      'Chính trị & Nhà nước',
      'Xã hội & Pháp luật',
      'Kinh tế & Thương mại',
      'Văn hóa & Tôn giáo',
      'Quân sự & Bảo vệ lãnh thổ',
    ],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    verificationNote:
      'Hệ thống dữ kiện pháp chế thời Lê sơ và cục diện chính trị thế kỷ XVI–XVIII được xác nhận rõ qua Quốc triều hình luật, Đại Việt sử ký toàn thư và Cương mục. Các vấn đề về vai trò nhà Mạc và tác động hai mặt của cục diện Trịnh – Nguyễn được trình bày theo hướng đa chiều của sử học hiện đại.',
    readingTimeMinutes: 13,
    wordCount: 2896,
    updatedAt: '2026-12-01',
    abstract:
      'Hơn ba thế kỷ từ năm 1428 đến trước phong trào Tây Sơn (1771) cho thấy hai quỹ đạo vận động lớn của lịch sử trung đại Việt Nam: giai đoạn tập quyền hóa đến cực điểm dưới thời Lê Thánh Tông với Bộ luật Hồng Đức làm biểu tượng, theo sau bởi sự phân rã kéo dài qua cục diện Nam – Bắc triều và Trịnh – Nguyễn phân tranh — một nghịch lý lịch sử khi chia cắt chính trị lại song hành với sự hưng khởi của kinh tế hàng hóa, chữ Nôm và tiến trình mở cõi phương Nam.',
    archivalPlate: {
      catalogCode: 'VN-CH07-1483',
      title: 'Quốc triều hình luật và Không gian Hai Đàng',
      eraLabel: '1428 – 1771 (Lê sơ – Nhà Mạc – Lê trung hưng – Đàng Trong)',
      locationLabel: 'Thăng Long – Sông Gianh – Hội An – Gia Định',
      caption:
        'Hồ sơ biên khảo cấu trúc pháp chế thời Hồng Đức (722 điều luật) và sự chuyển dịch địa – chính trị từ đồng bằng sông Hồng đến vùng đất phương Nam suốt thế kỷ XVI–XVIII.',
      attributionNote:
        'Biên soạn đối chiếu từ Quốc triều hình luật (bản dịch Viện Sử học), Đại Việt sử ký toàn thư, Cương mục và Bộ Lịch sử Việt Nam (15 tập).',
      motif: 'stele',
    },
    sections: [
      {
        key: 'overview',
        title: 'Tổng quan',
        paragraphs: [
          'Nếu thế kỷ XV là giai đoạn Đại Việt vươn tới đỉnh cao của mô hình nhà nước quân chủ quan liêu tập quyền ổn định và quy củ nhất, thì các thế kỷ XVI–XVIII lại là thời kỳ của những đứt gãy thể chế sâu sắc nhưng đầy năng lượng biến chuyển. Trên trục thời gian hơn 340 năm này, lịch sử Việt Nam đi qua ba cấu trúc chính trị nối tiếp nhau: thịnh trị Lê sơ (1428–1527), cục diện Nam – Bắc triều giữa nhà Mạc và nhà Lê trung hưng (1527–1592), và thế chia cắt Đàng Ngoài – Đàng Trong giữa Chúa Trịnh và Chúa Nguyễn (cuối thế kỷ XVI đến cuối thế kỷ XVIII).',
          'Nhìn dưới lăng kính lịch sử xã hội và kinh tế, giai đoạn này phá vỡ cách hiểu giản đơn rằng "tập quyền đồng nghĩa với tiến bộ, còn phân quyền hoàn toàn là suy thoái". Trong lòng thời kỳ chia cắt chính trị kéo dài, Việt Nam chứng kiến sự trỗi dậy chưa từng có của thương mại biển (Hội An, Phố Hiến), sự phục hồi sinh động của văn hóa dân gian và chữ Nôm, quá trình tiếp xúc sớm với phương Tây cùng bước khởi đầu của chữ Quốc ngữ, và đặc biệt là sự mở rộng địa lý – hành chính xuống toàn bộ vùng đồng bằng sông Cửu Long.',
        ],
        keyPoints: [
          'Lê Thánh Tông hoàn thiện mô hình quân chủ quan liêu Nho giáo và ban hành Quốc triều hình luật (Bộ luật Hồng Đức).',
          'Thế kỷ XVI–XVIII đánh dấu bước ngoặt phân rã chính trị (Nam – Bắc triều, Trịnh – Nguyễn) nhưng mở ra sự phát triển đa trung tâm về thương mại biển và tiến trình Phương Nam.',
        ],
      },
      {
        key: 'context',
        title: 'Bối cảnh lịch sử',
        paragraphs: [
          'Sau thắng lợi Lam Sơn năm 1428, triều Lê sơ đứng trước yêu cầu cấp thiết phải thiết lập một bộ máy quản trị đủ mạnh để vừa phòng thủ trước phương Bắc, vừa ổn định sản xuất nông nghiệp và khôi phục đời sống văn hóa sau hai mươi năm Minh thuộc. Trong ba thập kỷ đầu (Lê Thái Tổ, Lê Thái Tông, Lê Nhân Tông), quyền lực còn bị chi phối nặng bởi nhóm công thần võ tướng dẫn tới nhiều vụ tranh đoạt và thanh trừng nội bộ. Phải đến khi Lê Thánh Tông lên ngôi năm 1460, mô hình nhà nước quan liêu tuyển chọn qua khoa cử Nho học mới thực sự thắng thế tuyệt đối.',
          'Bước sang thế kỷ XVI–XVII, bối cảnh khu vực Đông Á và Đông Nam Á thay đổi sâu sắc với "thời đại thương mại" (Age of Commerce): thương thuyền Bồ Đào Nha, Hà Lan, Anh, Pháp, Nhật Bản (Châu Ấn thuyền) và thương nhân Hoa kiều hoạt động nhộn nhịp dọc tuyến hàng hải Biển Đông. Chính luồng giao thương và kỹ thuật quân sự mới (súng đại bác, tàu chiến) từ mạng lưới biển này đã tác động trực tiếp đến tương quan lực lượng giữa Đàng Ngoài và Đàng Trong.',
        ],
      },
      {
        key: 'deep_causes',
        title: 'Nguyên nhân sâu xa',
        paragraphs: [
          'Sự suy sụp nhanh chóng của nhà Lê sơ chỉ chưa đầy ba thập kỷ sau thời kỳ thịnh trị Hồng Đức bắt nguồn từ mâu thuẫn nội tại của chính mô hình tập quyền Nho giáo quá tập trung. Khi mọi quyết sách phụ thuộc vào phẩm chất cá nhân của nhà vua mà thiếu cơ chế tự điều chỉnh độc lập, sự xuất hiện của các ông vua bạo ngược hoặc yếu kém (Lê Uy Mục, Lê Tương Dực) lập tức khiến bộ máy quan liêu trượt vào tham nhũng. Đồng thời, chế độ quân điền không ngăn được quá trình tư hữu hóa và kiêm tính ruộng đất, đẩy hàng loạt nông dân mất đất vào các cuộc khởi nghĩa đầu thế kỷ XVI.',
          'Sự phân chia lâu dài thành Đàng Ngoài và Đàng Trong lại có căn nguyên địa – chính trị và kinh tế sâu xa. Đồng bằng sông Hồng có mật độ dân số cao, thiết chế làng xã cổ truyền bền chặt và chịu sức ép nhân khẩu lớn, trong khi dải đất Thuận – Quảng và vùng phương Nam lại giàu tiềm năng đất hoang, rừng biển và tiếp cận trực tiếp các tuyến hải thương quốc tế. Hai không gian kinh tế – xã hội khác biệt này tạo cơ sở vật chất vững chắc để chính quyền Chúa Nguyễn đứng vững trước thế lực đông dân hơn của Chúa Trịnh suốt gần hai thế kỷ.',
        ],
      },
      {
        key: 'direct_causes',
        title: 'Nguyên nhân trực tiếp',
        paragraphs: [
          'Trước sự mục nát của triều đình Lê sơ và các cuộc nổi dậy như khởi nghĩa Trần Cảo (1516), võ tướng Mạc Đăng Dung đã tập hợp lực lượng dẹp loạn, dần thâu tóm thực quyền và lập ra nhà Mạc năm 1527. Sự kiện này lập tức vấp phải phản ứng của bộ phận cựu thần trung thành với họ Lê tại Thanh Hóa đứng đầu là Nguyễn Kim (từ 1533), châm ngòi cho cuộc chiến tranh Nam – Bắc triều kéo dài gần 60 năm.',
          'Sau khi Nguyễn Kim mất, quyền chỉ huy Nam triều rơi vào tay con rể là Trịnh Kiểm, tạo nên mâu thuẫn sống còn giữa hai dòng họ Trịnh và Nguyễn. Năm 1558, để bảo toàn tính mạng và lực lượng, Nguyễn Hoàng xin vào trấn thủ Thuận Hóa (sau kiêm Quảng Nam). Khi họ Trịnh đánh bại nhà Mạc ở Thăng Long năm 1592 và thiết lập thể chế "Vua Lê – Chúa Trịnh", Nguyễn Hoàng cắt đứt sự lệ thuộc vào năm 1600, trực tiếp dẫn tới bảy cuộc chiến tranh Trịnh – Nguyễn liên tiếp từ năm 1627 đến 1672.',
        ],
      },
      {
        key: 'actors',
        title: 'Nhân vật & Lực lượng chủ đạo',
        paragraphs: [
          'Ở nửa đầu giai đoạn, Lê Thánh Tông là nhân vật trung tâm định hình khuôn mẫu chính trị và pháp chế, bên cạnh tầng lớp sĩ phu khoa bảng (như Ngô Sĩ Liên — người biên soạn Đại Việt sử ký toàn thư năm 1479) làm trụ cột vận hành bộ máy quan liêu. Đến thế kỷ XVI, Mạc Đăng Dung mở ra vương triều Mạc với sự đồng hành của những trí thức lớn như Trạng Trình Nguyễn Bỉnh Khiêm — người có tầm ảnh hưởng tư tưởng bao trùm cả Bắc triều, nhà Lê – Trịnh lẫn Chúa Nguyễn.',
          'Từ cuối thế kỷ XVI đến thế kỷ XVIII, sân khấu lịch sử bị chi phối bởi hai tập đoàn phong kiến lớn là các đời Chúa Trịnh ở Đàng Ngoài (khởi đầu từ Trịnh Kiểm, Trịnh Tùng) và các đời Chúa Nguyễn ở Đàng Trong (khởi đầu từ Nguyễn Hoàng, tiếp nối bởi Nguyễn Phúc Nguyên, Nguyễn Phúc Chu, cùng các danh thần như Đào Duy Từ xây dựng Lũy Thầy, Nguyễn Hữu Cảnh xác lập phủ Gia Định năm 1698). Bên cạnh tầng lớp cầm quyền, hai lực lượng xã hội mới đóng vai trò ngày càng lớn là tầng lớp lưu dân khai khẩn phương Nam (bao gồm người Việt và cộng đồng người Hoa di cư như nhóm Dương Ngạn Địch, Trần Thượng Xuyên, Mạc Cửu) cùng tầng lớp thương nhân đô thị tại Kẻ Chợ, Phố Hiến, Hội An.',
        ],
      },
      {
        key: 'chronology',
        title: 'Diễn biến chính',
        paragraphs: [
          'Giai đoạn 1460–1497 là đỉnh cao triều Lê Thánh Tông: tổ chức lại triều đình theo Lục bộ – Lục khoa – Lục tự, chia cả nước thành 13 đạo thừa tuyên với cơ chế Tam ty giám sát chéo, hoàn thiện phép quân điền, lập Bản đồ Hồng Đức, đặt bia Tiến sĩ ở Văn Miếu (1484), mở đạo thừa tuyên Quảng Nam (1471) và tập đại thành Quốc triều hình luật (Bộ luật Hồng Đức, khoảng 1483).',
          'Từ năm 1505 đến 1527, nhà Lê sơ khủng hoảng dữ dội; năm 1527 Mạc Đăng Dung lập nhà Mạc. Giai đoạn 1533–1592 diễn ra chiến tranh Nam – Bắc triều khốc liệt tại đồng bằng Bắc Bộ và Thanh – Nghệ cho đến khi Trịnh Tùng chiếm lại Thăng Long (1592), buộc nhà Mạc rút lên Cao Bằng tồn tại thêm đến khoảng năm 1677. Trong khi đó, năm 1558 Nguyễn Hoàng vào Thuận Hóa và từng bước xây dựng cơ đồ tự chủ ở Đàng Trong.',
          'Từ năm 1627 đến 1672, Chúa Trịnh và Chúa Nguyễn tiến hành 7 đợt giao tranh lớn quanh khu vực Nghệ An – Quảng Bình – sông Gianh nhưng bất phân thắng bại, buộc hai bên đình chiến và lấy sông Gianh làm ranh giới chia cắt suốt hơn một thế kỷ (1672–1774). Ở Đàng Trong, các Chúa Nguyễn đẩy mạnh khai mở về phía Nam: lập dinh Trấn Biên và Phiên Trấn (phủ Gia Định, 1698), thu nạp vùng Hà Tiên (1708) và từng bước xác lập đơn vị hành chính trên toàn vùng đồng bằng sông Cửu Long trước khi rơi vào suy thoái nửa sau thế kỷ XVIII.',
        ],
      },
      {
        key: 'analysis',
        title: 'Phân tích chuyên sâu & Quyết định bước ngoặt',
        paragraphs: [
          'Thành tựu thể chế xuất sắc nhất của thời Lê sơ là Quốc triều hình luật (Bộ luật Hồng Đức) gồm 722 điều, chia làm 6 quyển, 13 chương. Dù tiếp thu kỹ thuật lập pháp của Đường luật, Bộ luật Hồng Đức chứa đựng những nguyên tắc thuần Việt vượt trội so với chuẩn mực Nho giáo chính thống đương thời: thừa nhận quyền sở hữu tài sản riêng của người vợ, quyền thừa kế ngang hàng giữa con trai và con gái (kể cả hương hỏa khi không có con trai), bảo vệ quyền lợi người nông dân canh tác công điền, nghiêm trị quan lại nhũng nhiễu và quy định rõ trách nhiệm bảo vệ chủ quyền biên cương. Điều này chứng minh pháp luật thời Lê Thánh Tông không phải là sự sao chép cơ học mô hình Trung Hoa mà là sự dung hợp sâu sắc giữa lý thuyết pháp trị và tập quán bản địa Đông Nam Á.',
          'Trong cục diện thế kỷ XVI–XVIII, hai quyết định bước ngoặt có tầm ảnh hưởng lâu dài là việc Nguyễn Hoàng tiến vào Thuận Hóa (1558) và chính sách mở cửa thương mại biển của cả nhà Mạc lẫn Chúa Nguyễn. Thay vì chỉ dựa vào nông nghiệp khép kín, Chúa Nguyễn biến Hội An thành thương cảng quốc tế sôi động bậc nhất Đông Nam Á thế kỷ XVII, tận dụng nguồn thuế quan và vũ khí phương Tây để cân bằng sức mạnh với Đàng Ngoài có dân số đông gấp nhiều lần. Song song đó, sự tiếp xúc với các giáo sĩ phương Tây (Dòng Tên) và cộng tác viên bản địa đã dẫn đến sự ra đời và hoàn thiện bước đầu của chữ Quốc ngữ theo mẫu tự Latinh (tiêu biểu là công trình từ điển của Alexandre de Rhodes in năm 1651 trên cơ sở kế thừa nhiều giáo sĩ tiền nhiệm) — một di sản văn hóa ngoài dự tính nhưng có tác động cách mạng ở các thế kỷ sau.',
        ],
      },
      {
        key: 'outcomes',
        title: 'Kết quả trực tiếp',
        paragraphs: [
          'Cuối thế kỷ XV, Đại Việt đạt tới quy mô bộ máy hành chính quy củ, kỷ cương pháp luật chặt chẽ và hệ thống giáo dục khoa cử phát triển rộng khắp. Tuy nhiên, bước sang thế kỷ XVI–XVII, các cuộc nội chiến liên miên Nam – Bắc triều và Trịnh – Nguyễn đã gây tổn thất nặng nề về nhân mạng và tài sản cho nông dân hai miền, đặc biệt ở vùng chiến địa Thanh – Nghệ – Quảng Bình.',
          'Kết quả địa – chính trị nổi bật nhất đến giữa thế kỷ XVIII là diện mạo lãnh thổ Đại Việt đã mở rộng gấp nhiều lần so với thời Lý – Trần, vươn dài tới vịnh Thái Lan với trung tâm kinh tế nông nghiệp – thương mại trù phú bậc nhất tại vùng Gia Định. Tuy nhiên, vào giữa thế kỷ XVIII, cả hai chính quyền Đàng Ngoài và Đàng Trong đều lâm vào khủng hoảng quản trị sâu sắc: Đàng Ngoài chìm trong nạn kiêu binh và khởi nghĩa nông dân lan rộng, còn Đàng Trong suy đồi vì tệ lạm thu và quyền thần Trương Phúc Loan.',
        ],
      },
      {
        key: 'long_term_impact',
        title: 'Hệ quả lâu dài',
        paragraphs: [
          'Di sản lớn nhất của ba thế kỷ này đối với Việt Nam hiện đại là sự hình thành bản sắc văn hóa – địa lý đa vùng miền (Bắc – Trung – Nam) trong cùng một cộng đồng quốc gia. Quá trình cộng cư, khai khẩn và giao lưu văn hóa phức hợp giữa người Việt, người Chăm, người Khmer và người Hoa tại miền Trung và Nam Bộ đã làm phong phú vượt bậc ngôn ngữ, tín ngưỡng, ẩm thực và tính cách cởi mở của xã hội Việt Nam.',
          'Về mặt văn hóa – tinh thần, sự suy yếu tạm thời của thế độc tôn Nho giáo trong giai đoạn phân tranh đã giải phóng sức sáng tạo của văn học chữ Nôm, nghệ thuật điêu khắc đình làng, hát chèo, tuồng và các tín ngưỡng dân gian (như tín ngưỡng thờ Mẫu), tạo tiền đề trực tiếp cho giai đoạn rực rỡ của văn học trung đại thế kỷ XVIII – đầu thế kỷ XIX.',
        ],
      },
      {
        key: 'significance',
        title: 'Ý nghĩa lịch sử',
        paragraphs: [
          'Giai đoạn 1428–1771 chứng minh năng lực tự hoàn thiện thể chế của nhà nước quân chủ Việt Nam (đỉnh cao ở Bộ luật Hồng Đức và hệ thống 13 đạo thừa tuyên), đồng thời bộc lộ giới hạn cấu trúc của chế độ quân chủ chuyên chế khi đối diện với bài toán kế vị và quản trị không gian lãnh thổ ngày càng mở rộng.',
          'Quan trọng hơn, giai đoạn này cho thấy lịch sử Việt Nam không vận động theo một đường thẳng khép kín trong đồng bằng sông Hồng mà luôn gắn bó mật thiết với Biển Đông và mạng lưới giao thương khu vực. Chính sự năng động của vùng đất Đàng Trong và sức sống của cộng đồng lưu dân đã biến thách thức chia cắt thành động lực mở rộng không gian sinh tồn của dân tộc.',
        ],
      },
      {
        key: 'debates',
        title: 'Những điểm còn tranh luận học thuật',
        paragraphs: [
          'Vấn đề được tranh luận sôi nổi nhất suốt nhiều thập kỷ qua là đánh giá vai trò lịch sử và nguyên nhân sụp đổ của Vương triều Mạc (1527–1592). Nếu chính sử triều Lê trung hưng và triều Nguyễn phủ nhận tính chính danh của nhà Mạc ("ngụy triều") do hành vi soán ngôi và sự nhượng bộ ngoại giao năm 1540 của Mạc Đăng Dung với nhà Minh, thì giới sử học hiện đại (Viện Sử học và nhiều hội thảo chuyên đề trên Tạp chí Nghiên cứu Lịch sử) đã ghi nhận công bằng hơn những đóng góp tích cực của nhà Mạc về khuyến khích công thương nghiệp, nghề gốm Chu Đậu – Bát Tràng, kiến trúc đình làng và duy trì 22 khoa thi tiến sĩ. Nguyên nhân sụp đổ của nhà Mạc được lý giải tổng hợp từ áp lực tư tưởng "phù Lê" mạnh mẽ trong giới sĩ phu, sự chia rẽ nội bộ hoàng tộc sau đời Mạc Phúc Nguyên và tổn thất trong chiến tranh tiêu hao kéo dài với quân Lê – Trịnh.',
          'Thứ hai là tranh luận về cách tiếp cận quá trình "Nam tiến" và cục diện Trịnh – Nguyễn. Trong khi các tài liệu truyền thống thường mô tả Nam tiến như một tiến trình khai hoang một chiều, sử học hiện đại (cả trong nước và quốc tế) chú trọng phân tích đa chiều hơn: đặt tiến trình này trong mối quan hệ giao thoa, cộng cư phức tạp về kinh tế, văn hóa, hôn nhân và cả xung đột chính trị với các cộng đồng Chăm, Khmer và các thiết chế bản địa, tránh cái nhìn giản đơn hóa lịch sử vùng đất phương Nam.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Đánh giá lại Nhà Mạc và Cục diện Hai Đàng',
          body: 'Sử học hiện đại khuyến nghị vượt qua nhãn dán "chính thống – ngụy triều" của sử quan phong kiến để đánh giá đồng thời cả mặt hạn chế chính trị (nhượng bộ biên giới năm 1540, nội chiến kéo dài) lẫn những thành tựu kinh tế hàng hóa, giáo dục và văn hóa thực tế của nhà Mạc cũng như hai chính quyền Đàng Ngoài – Đàng Trong.',
        },
      },
    ],
    sourceIds: [
      'src-dvsktt',
      'src-kdvstgcm',
      'src-hongduc-quocluat',
      'src-viensuhoc-lsvn',
      'src-tapchi-ncls',
    ],
    figureIds: ['fig-le-loi', 'fig-nguyen-trai', 'fig-le-thanh-tong', 'fig-mac-dang-dung', 'fig-nguyen-hoang'],
    eventIds: [
      'evt-luat-hong-duc-1483',
      'evt-nam-bac-trieu-1527',
      'evt-trinh-nguyen-phan-tranh-1627',
    ],
    relatedArticleIds: ['art-ch06', 'art-ch08'],
  },
  {
    id: 'art-ch08',
    slug: 'phong-trao-tay-son-va-vuong-trieu-nguyen',
    periodId: 'ch-08',
    title: 'Phong trào Tây Sơn (1771–1802) và Vương triều Nguyễn trong Thế kỷ XIX',
    subtitle:
      'Từ cơn bão nông dân đập tan chia cắt và đánh bại ngoại xâm hai đầu đến công cuộc thống nhất lãnh thổ, cải cách hành chính Minh Mạng và bi kịch bế tắc trước làn sóng phương Tây',
    timeframe: '1771–1884 (Trọng tâm 1771–1858)',
    location: 'Ấp Tây Sơn (Bình Định), Rạch Gầm – Xoài Mút, Ngọc Hồi – Đống Đa, Gia Định và Kinh đô Huế',
    domains: [
      'Quân sự & Bảo vệ lãnh thổ',
      'Chính trị & Nhà nước',
      'Xã hội & Pháp luật',
      'Kinh tế & Thương mại',
      'Ngoại giao & Hội nhập',
    ],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    verificationNote:
      'Các sự kiện quân sự và hành chính được kiểm chứng qua Châu bản triều Nguyễn, Khâm định Việt sử Thông giám cương mục và nghiên cứu của Viện Sử học. Đánh giá về Nguyễn Ánh / Gia Long và chính sách đối ngoại "bế quan tỏa cảng" của nhà Nguyễn là hai chủ đề tranh luận học thuật lớn, được trình bày cân bằng nhiều quan điểm.',
    readingTimeMinutes: 14,
    wordCount: 2966,
    updatedAt: '2026-12-01',
    abstract:
      'Cuối thế kỷ XVIII và nửa đầu thế kỷ XIX chứng kiến hai bước ngoặt lớn định hình nước Việt Nam hiện đại: Phong trào Tây Sơn bùng nổ từ tầng lớp nông dân đã đập tan cục diện Trịnh – Nguyễn kéo dài hai trăm năm và lập nên hai chiến công chống ngoại xâm lẫy lừng (1785, 1789), rồi Vương triều Nguyễn lên nắm quyền năm 1802 đã hoàn tất thể chế thống nhất lãnh thổ toàn vẹn với quốc hiệu Việt Nam và cuộc cải cách cấp tỉnh của Minh Mạng, trước khi rơi vào thế bế tắc trước chủ nghĩa thực dân phương Tây.',
    archivalPlate: {
      catalogCode: 'VN-CH08-1802',
      title: 'Từ Chiến thắng Kỷ Dậu đến Châu bản Triều Nguyễn',
      eraLabel: '1771 – 1858 (Tây Sơn – Gia Long – Minh Mạng – Tự Đức)',
      locationLabel: 'Quy Nhơn – Thăng Long – Phú Xuân (Huế) – Gia Định',
      caption:
        'Khung tổng hợp quá trình chuyển giao từ cuộc cách mạng nông dân Tây Sơn sang nhà nước quân chủ tập quyền thống nhất của nhà Nguyễn qua hệ thống Châu bản và Mộc bản triều Nguyễn.',
      attributionNote:
        'Tham chiếu danh mục Châu bản & Mộc bản triều Nguyễn (Trung tâm Lưu trữ quốc gia I & IV), Khâm định Việt sử Thông giám cương mục và Bộ Lịch sử Việt Nam (Viện Sử học).',
      motif: 'woodblock',
    },
    sections: [
      {
        key: 'overview',
        title: 'Tổng quan',
        paragraphs: [
          'Khoảng gần một thế kỷ từ cuộc khởi nghĩa Tây Sơn (1771) đến khi súng đại bác của liên quân Pháp – Tây Ban Nha nổ tại Đà Nẵng (1858) là một trong những giai đoạn kịch tính và giàu nghịch lý nhất của lịch sử Việt Nam. Chỉ trong hơn ba mươi năm (1771–1802), đất nước trải qua cơn chấn động xã hội toàn diện nhất thời quân chủ: lật đổ đồng thời cả ba thế lực phong kiến cũ (Chúa Nguyễn, Chúa Trịnh, nhà Lê), đẩy lùi hai cuộc xâm lược quy mô lớn từ phía Nam (Xiêm, 1785) và phía Bắc (Thanh, 1789), xóa sổ ranh giới chia cắt Đàng Trong – Đàng Ngoài và đặt nền tảng cho một quốc gia thống nhất hoàn chỉnh.',
          'Khi Vương triều Nguyễn được thiết lập năm 1802 tại Phú Xuân (Huế), lần đầu tiên trong lịch sử có một triều đại trực tiếp cai quản toàn bộ dải đất chữ S từ biên giới phía Bắc đến vịnh Thái Lan với quốc hiệu Việt Nam (1804). Thế nhưng, chính trong nửa đầu thế kỷ XIX — khi triều Nguyễn hoàn thiện bộ máy hành chính tập quyền quy củ bậc nhất dưới thời Minh Mạng — thế giới bên ngoài đã bước vào kỷ nguyên cách mạng công nghiệp và chủ nghĩa đế quốc thực dân, đặt mô hình quân chủ Nho giáo truyền thống trước một thách thức sinh tồn hoàn toàn khác về bản chất.',
        ],
        keyPoints: [
          'Phong trào Tây Sơn chấm dứt chia cắt Trịnh – Nguyễn và bảo vệ độc lập dân tộc qua hai chiến thắng Rạch Gầm – Xoài Mút (1785) và Ngọc Hồi – Đống Đa (1789).',
          'Vương triều Nguyễn (1802) hoàn tất thống nhất lãnh thổ toàn quốc, thực hiện cải cách cấp tỉnh Minh Mạng (1831–1832) nhưng lúng túng trước làn sóng công nghiệp hóa và thực dân phương Tây.',
        ],
      },
      {
        key: 'context',
        title: 'Bối cảnh lịch sử',
        paragraphs: [
          'Vào thập niên 1760–1770, hệ thống chính trị hai miền đều rơi vào khủng hoảng trầm trọng. Ở Đàng Trong, sau thời kỳ mở mang năng động, bộ máy quyền lực của Chúa Nguyễn bị thao túng bởi quyền thần Trương Phúc Loan; tệ mua quan bán tước tràn lan, chính sách đúc tiền kẽm gây lạm phát nghiêm trọng, thuế tuần ty chồng chất làm tê liệt thương nghiệp và đẩy nông dân lẫn đồng bào miền núi vào cảnh khốn cùng. Ở Đàng Ngoài, tình trạng tập trung ruộng đất, mất mùa liên tiếp và sự suy đồi của phủ Chúa Trịnh đã kéo dài suốt nửa thế kỷ với hàng loạt cuộc khởi nghĩa nông dân nổ ra rộng khắp.',
          'Bước sang nửa đầu thế kỷ XIX, trong lúc nhà Nguyễn tập trung tái thiết đất nước sau hơn ba mươi năm nội chiến, bức tranh địa – chính trị châu Á biến đổi dữ dội. Cách mạng công nghiệp mang lại cho các cường quốc châu Âu (Anh, Pháp) ưu thế tuyệt đối về tàu hơi nước bọc thép, hỏa lực và tư bản thương mại. Sau khi Anh khuất phục Ấn Độ, Miến Điện và đánh bại nhà Thanh trong Chiến tranh Nha phiến (1839–1842), thực dân Pháp gấp rút tìm kiếm thuộc địa tại Đông Nam Á để cạnh tranh ảnh hưởng và mở đường thâm nhập vào miền Nam Trung Hoa.',
        ],
      },
      {
        key: 'deep_causes',
        title: 'Nguyên nhân sâu xa',
        paragraphs: [
          'Sự bùng nổ và lan rộng như vũ bão của phong trào Tây Sơn bắt nguồn từ sự khủng hoảng cấu trúc của cả hai chính quyền phong kiến Đàng Trong – Đàng Ngoài: cơ cấu quản trị dựa trên phân quyền cát cứ và đặc quyền dòng tộc không còn khả năng điều hòa lợi ích giữa nhà nước, tầng lớp thương nhân – địa chủ mới và đông đảo nông dân mất đất. Khẩu hiệu "lấy của nhà giàu chia cho người nghèo" thời kỳ đầu phản ánh trực tiếp khát vọng công bằng xã hội và giải phóng sức sản xuất của tầng lớp bình dân.',
          'Trong khi đó, nguyên nhân sâu xa dẫn tới sự suy yếu của nhà Tây Sơn và thắng lợi sau cùng của Nguyễn Ánh năm 1802 không chỉ nằm ở tài thao lược cá nhân mà còn ở cơ sở kinh tế và thể chế. Tây Sơn thiếu thời gian để chuyển hóa từ một phong trào quân sự nông dân thành một bộ máy hành chính ổn định toàn quốc (đặc biệt sau khi Quang Trung mất đột ngột năm 1792), trong khi Nguyễn Ánh kiểm soát được vùng đồng bằng Gia Định cực kỳ trù phú về lúa gạo, dễ tổ chức hậu cần dài hơi và tranh thủ được sự ủng hộ của tầng lớp địa chủ – sĩ phu bảo thủ muốn khôi phục trật tự cũ.',
        ],
      },
      {
        key: 'direct_causes',
        title: 'Nguyên nhân trực tiếp',
        paragraphs: [
          'Năm 1771, ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ dựng cờ khởi nghĩa tại ấp Tây Sơn (Bình Định), nhanh chóng thu phục đông đảo nông dân, thương nhân và các cộng đồng dân tộc Thượng (Ba Na), Chăm tại miền Trung. Tận dụng thời cơ Đàng Trong rối loạn, quân Chúa Trịnh vượt sông Gianh đánh chiếm Phú Xuân năm 1774, vô tình đẩy chính quyền Chúa Nguyễn vào thế lưỡng đầu thọ địch và sớm bị Tây Sơn đánh đổ ở Gia Định năm 1777.',
          'Hai cuộc chiến tranh chống ngoại xâm vĩ đại của Tây Sơn đều xuất phát trực tiếp từ hành động cầu viện nước ngoài của các thế lực phong kiến thất thế: Nguyễn Ánh cầu viện vua Xiêm dẫn tới cuộc tiến công của 5 vạn quân Xiêm vào Nam Bộ (1784–1785), và vua Lê Chiêu Thống cầu cứu nhà Thanh dẫn tới cuộc xâm lược của 29 vạn quân Tôn Sĩ Nghị cuối năm 1788. Ở chặng sau, cái chết đột ngột của Hoàng đế Quang Trung năm 1792 khi mới 39 tuổi để lại ngai vàng cho ấu chúa Nguyễn Quang Toản (Cảnh Thịnh) cùng sự thanh trừng nội bộ giữa các tướng lĩnh Tây Sơn, tạo thời cơ trực tiếp cho Nguyễn Ánh tổng phản công giành thắng lợi năm 1802.',
        ],
      },
      {
        key: 'actors',
        title: 'Nhân vật & Lực lượng chủ đạo',
        paragraphs: [
          'Nguyễn Huệ (Hoàng đế Quang Trung) là nhân vật kiệt xuất nhất của nửa cuối thế kỷ XVIII, kết hợp thiên tài quân sự hiếm có với tầm nhìn cải cách văn hóa – giáo dục cởi mở, sát cánh cùng các tướng lĩnh tài năng (Trần Quang Diệu, Bùi Thị Xuân, Võ Văn Dũng) và các sĩ phu Bắc Hà cộng tác (Ngô Thì Nhậm, Phan Huy Ích, Nguyễn Thiếp).',
          'Ở phía Vương triều Nguyễn, hai kiến trúc sư trung tâm là Nguyễn Ánh (Gia Long) — người bền bỉ tổ chức hậu phương Gia Định và hoàn tất thống nhất lãnh thổ năm 1802 — và con trai ông là Hoàng đế Minh Mạng — nhà quản trị hành chính mẫu mực theo khuôn mẫu tập quyền Nho giáo, cùng các danh thần như Lê Văn Duyệt, Nguyễn Công Trứ (nổi tiếng với công cuộc khẩn hoang lập huyện Tiền Hải, Kim Sơn). Giai đoạn giữa thế kỷ XIX còn ghi dấu tầng lớp sĩ phu canh tân như Nguyễn Trường Tộ, Nguyễn Lộ Trạch với hàng loạt bản điều trần kêu gọi cải cách nhưng không được triều đình Tự Đức thực thi.',
        ],
      },
      {
        key: 'chronology',
        title: 'Diễn biến chính',
        paragraphs: [
          'Giai đoạn 1771–1789 là chuỗi thắng lợi liên hoàn của phong trào Tây Sơn: khởi nghĩa tại Bình Định (1771), kiểm soát Quy Nhơn – Quảng Nam, đánh đổ Chúa Nguyễn tại Gia Định (1777). Tháng 1/1785, Nguyễn Huệ bố trí trận địa phục kích thủy – bộ tại Rạch Gầm – Xoài Mút trên sông Tiền đánh tan quân Xiêm. Năm 1786, với khẩu hiệu "Phù Lê diệt Trịnh", Nguyễn Huệ tiến ra Bắc Hà lật đổ họ Trịnh. Cuối năm 1788, trước 29 vạn quân Thanh chiếm Thăng Long, ông lên ngôi Hoàng đế Quang Trung ở Phú Xuân, hành quân thần tốc ra Bắc và chỉ trong 5 ngày Tết Kỷ Dậu (tháng 1/1789) giành đại thắng Ngọc Hồi – Đống Đa.',
          'Từ 1789 đến 1792, Quang Trung ban Chiếu khuyến nông, chấn chỉnh thuế khóa, thành lập Sùng Chính viện đề cao chữ Nôm và thực hiện ngoại giao mềm dẻo với nhà Thanh. Tuy nhiên, ngay từ năm 1788, Nguyễn Ánh đã chiếm lại được Gia Định; sau khi Quang Trung mất (1792), triều Tây Sơn suy yếu dần do nội chiến nội bộ và mất Quy Nhơn (1799), Phú Xuân (1801) rồi Thăng Long (1802).',
          'Năm 1802, Nguyễn Ánh lên ngôi Gia Long tại Huế, đặt quốc hiệu Việt Nam (1804) và ban hành Hoàng Việt luật lệ (1815). Dưới triều Minh Mạng (1820–1841), bộ máy tập quyền đạt đỉnh cao với cuộc cải cách hành chính toàn quốc 1831–1832 (bãi bỏ Bắc Thành và Gia Định Thành, lập 30 tỉnh và phủ Thừa Thiên), lập Nội các – Cơ mật viện, hoàn thiện Châu bản và thực thi chủ quyền biển đảo tại Hoàng Sa. Từ thời Thiệu Trị (1841–1847) đến Tự Đức (1847–1883), các cuộc nổi dậy nông dân bùng phát liên tiếp, chính sách cấm đạo và hạn chế thông thương với phương Tây làm gia tăng căng thẳng ngoại giao dẫn tới cuộc tấn công của liên quân Pháp – Tây Ban Nha năm 1858.',
        ],
      },
      {
        key: 'analysis',
        title: 'Phân tích chuyên sâu & Quyết định bước ngoặt',
        paragraphs: [
          'Nghệ thuật quân sự của Nguyễn Huệ tại Rạch Gầm – Xoài Mút (1785) và Ngọc Hồi – Đống Đa (1789) đạt đến đỉnh cao về tính bất ngờ, tốc độ cơ động chiến lược và khả năng kết hợp nhuần nhuyễn thủy quân, tượng binh, hỏa khí cùng địa hình tự nhiên. Nhưng về mặt thể chế, quyết định chia đất làm ba vùng cai quản giữa ba anh em Tây Sơn sau năm 1786 đã sớm tạo nên mâu thuẫn nội bộ giữa Nguyễn Nhạc và Nguyễn Huệ, làm suy giảm tính thống nhất quyền lực và tạo khoảng trống để Nguyễn Ánh tái lập căn cứ ở Gia Định.',
          'Dưới triều Nguyễn, quyết định mang tầm vóc cấu trúc lớn nhất là cuộc cải cách hành chính năm 1831–1832 của Minh Mạng. Bằng việc xóa bỏ hai tổng trấn bán tự trị quá mạnh là Bắc Thành và Gia Định Thành để thiết lập hệ thống 30 tỉnh thống nhất trực thuộc triều đình trung ương, Minh Mạng đã chuyển Việt Nam từ trạng thái "thống nhất trên danh nghĩa bằng quân quản vùng" sang một quốc gia đơn nhất có quản trị hành chính đồng bộ. Tuy nhiên, nghịch lý lớn của triều Nguyễn nằm ở sự phục cổ Nho giáo quá nặng (tiêu biểu là việc Hoàng Việt luật lệ năm 1815 chịu ảnh hưởng đậm nét của Đại Thanh luật lệ và thu hẹp nhiều quy định tiến bộ về quyền phụ nữ vốn có trong Bộ luật Hồng Đức) cùng thái độ dè dặt cực đoan trước thương mại và kỹ nghệ phương Tây.',
        ],
      },
      {
        key: 'outcomes',
        title: 'Kết quả trực tiếp',
        paragraphs: [
          'Phong trào Tây Sơn đã hoàn thành hai sứ mệnh lịch sử trọng đại là đập tan trật tự cát cứ Trịnh – Nguyễn và bảo vệ trọn vẹn nền độc lập dân tộc trước hai thế lực ngoại xâm mạnh ở hai đầu đất nước. Dù triều đại Tây Sơn tồn tại ngắn ngủi, những cải cách ngôn ngữ chữ Nôm và tư tưởng phá vỡ rào cản đẳng cấp phong kiến của Quang Trung đã để lại dấu ấn sâu đậm trong tâm thức dân tộc.',
          'Vương triều Nguyễn khép lại hơn hai thế kỷ nội chiến, kiến tạo một lãnh thổ thống nhất hoàn chỉnh, xây dựng Kinh thành Huế, đẩy mạnh khai hoang vùng ven biển Bắc Bộ và Nam Bộ, đồng thời để lại kho tàng di sản tư liệu hành chính đồ sộ bậc nhất lịch sử quân chủ Việt Nam là Châu bản và Mộc bản triều Nguyễn. Tuy vậy, nền kinh tế tiểu nông nặng tính tự cấp tự túc, xã hội bất ổn bởi hàng trăm cuộc khởi nghĩa nông dân và lực lượng quân sự lạc hậu đã khiến triều đình Huế không đủ sức đứng vững khi chủ nghĩa thực dân phương Tây nổ súng xâm lược năm 1858.',
        ],
      },
      {
        key: 'long_term_impact',
        title: 'Hệ quả lâu dài',
        paragraphs: [
          'Giai đoạn 1771–1858 trực tiếp định hình không gian quốc gia Việt Nam hiện đại: từ quốc hiệu Việt Nam (1804), ranh giới lãnh thổ liền mạch Bắc – Trung – Nam, hệ thống phân chia đơn vị hành chính cấp tỉnh khởi nguồn từ cải cách Minh Mạng (1831–1832), cho đến hệ thống bằng chứng hành chính liên tục khẳng định chủ quyền đối với hai quần đảo Hoàng Sa và Trường Sa được bảo lưu trong Châu bản triều Nguyễn.',
          'Về văn hóa, đây cũng là kỷ nguyên rực rỡ bậc nhất của văn học cổ điển chữ Nôm (với đỉnh cao như Truyện Kiều của Nguyễn Du, thơ Hồ Xuân Hương, Bà Huyện Thanh Quan, cung oán ngâm khúc...) — phản ánh khát vọng nhân bản và tự do cá nhân sâu sắc nảy sinh chính từ những biến động dữ dội của thời đại.',
        ],
      },
      {
        key: 'significance',
        title: 'Ý nghĩa lịch sử',
        paragraphs: [
          'Lịch sử Tây Sơn và triều Nguyễn thế kỷ XIX cho thấy quá trình thống nhất một quốc gia không chỉ dừng ở thắng lợi quân sự mà đòi hỏi năng lực thể chế hóa lâu dài và đặc biệt là khả năng thích ứng với biến chuyển của thế giới bên ngoài. Chiến công của Quang Trung khẳng định tiềm lực tự vệ phi thường của dân tộc khi hội tụ được ý chí nhân dân và lãnh đạo kiệt xuất.',
          'Trong khi đó, kinh nghiệm của triều Nguyễn nửa đầu thế kỷ XIX để lại bài học sâu sắc về cái giá của sự bảo thủ thể chế: một bộ máy hành chính tập quyền dù chặt chẽ đến đâu theo tiêu chuẩn nông nghiệp truyền thống vẫn có thể bị đánh bại nhanh chóng nếu không kịp chuyển đổi sang kinh tế công thương, khoa học kỹ thuật và ngoại giao chủ động trước trật tự thế giới đang công nghiệp hóa.',
        ],
      },
      {
        key: 'debates',
        title: 'Những điểm còn tranh luận học thuật',
        paragraphs: [
          'Hai chủ đề tranh luận lớn nhất của giai đoạn này xoay quanh việc đánh giá nhân vật Nguyễn Ánh / Gia Long và chính sách "bế quan tỏa cảng" của nhà Nguyễn. Về Nguyễn Ánh, một khuynh hướng sử học nhấn mạnh trách nhiệm lịch sử nặng nề khi ông cầu viện quân Xiêm (1784–1785) và ký Hiệp ước Versailles (1787) với Pháp nhằm đánh bại Tây Sơn. Khuynh hướng nghiên cứu đổi mới từ cuối thế kỷ XX đến nay (thể hiện qua nhiều hội thảo của Viện Sử học và Tạp chí Nghiên cứu Lịch sử) không biện minh cho việc cầu viện ngoại bang, nhưng yêu cầu đánh giá công bằng hơn vai trò thực tế của Gia Long và nhà Nguyễn trong việc hoàn tất thống nhất lãnh thổ, tổ chức hành chính, khai hoang, xác lập chủ quyền biển đảo và bảo tồn di sản văn hóa.',
          'Về chính sách "bế quan tỏa cảng" và đối phó phương Tây thời Minh Mạng – Thiệu Trị – Tự Đức, nhiều nhà nghiên cứu phê phán triều đình Huế bảo thủ, đóng cửa giao thương, cấm đạo cực đoan và khước từ các đề nghị canh tân (như của Nguyễn Trường Tộ), bỏ lỡ cơ hội tự cường tương tự Minh Trị Duy tân ở Nhật Bản. Ngược lại, một số học giả hiện đại lưu ý rằng thực tế nhà Nguyễn không hoàn toàn "đóng cửa tuyệt đối" (vẫn duy trì thuyền công giao thương với Singapore, Batavia, Quảng Đông và từng cử sứ đoàn sang phương Tây tìm hiểu kỹ thuật), và tâm thế phòng vệ khắt khe của triều đình Huế xuất phát một phần từ nỗi lo hiện hữu trước làn sóng thực dân hóa đã nuốt chửng Ấn Độ, Miến Điện và làm chao đảo nhà Thanh — dù cách ứng phó bảo thủ đó cuối cùng đã không cứu được nền độc lập.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Tranh luận về Nguyễn Ánh và Chính sách Đối ngoại Nhà Nguyễn',
          body: 'Sử học đương đại nhìn nhận triều Nguyễn như một thực thể lịch sử phức hợp: vừa ghi nhận thành tựu thống nhất lãnh thổ, cải cách cấp tỉnh Minh Mạng và lưu trữ Châu bản, vừa phân tích thẳng thắn giới hạn bảo thủ Nho giáo, sai lầm cầu viện ngoại bang cuối thế kỷ XVIII và sự thất bại trong canh tân ứng phó với chủ nghĩa thực dân thế kỷ XIX.',
        },
      },
    ],
    sourceIds: [
      'src-kdvstgcm',
      'src-chauban-nguyen',
      'src-viensuhoc-lsvn',
      'src-baotang-lsqg',
      'src-tapchi-ncls',
    ],
    figureIds: ['fig-nguyen-hoang', 'fig-nguyen-hue', 'fig-nguyen-anh', 'fig-minh-mang'],
    eventIds: [
      'evt-rach-gam-xoai-mut-1785',
      'evt-ngoc-hoi-dong-da-1789',
      'evt-thanh-lap-nha-nguyen-1802',
      'evt-cai-cach-minh-mang-1831',
    ],
    relatedArticleIds: ['art-ch07', 'art-ch09'],
  },
  {
    id: 'art-ch09',
    slug: 'viet-nam-thoi-phap-thuoc-1858-1945',
    periodId: 'ch-09',
    title: 'Việt Nam thời Pháp thuộc (1858–1945): Thuộc địa hóa, Chuyển biến Xã hội và Các khuynh hướng Cứu nước',
    subtitle:
      'Từ tiếng súng Đà Nẵng và Hòa ước Patenôtre đến cấu trúc cai trị Liên bang Đông Dương, sự chuyển mình văn hóa – xã hội cận đại và hành trình tìm đường giải phóng dân tộc',
    timeframe: '1858–1945',
    location: 'Đà Nẵng, Nam Kỳ, Bắc Kỳ, Trung Kỳ (Liên bang Đông Dương) và các địa bàn hoạt động hải ngoại',
    domains: [
      'Chính trị & Nhà nước',
      'Kinh tế & Thương mại',
      'Xã hội & Pháp luật',
      'Văn hóa & Tôn giáo',
      'Quân sự & Bảo vệ lãnh thổ',
    ],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    verificationNote:
      'Các mốc xâm lược, văn kiện điều ước (1862, 1884), cơ chế hai cuộc khai thác thuộc địa và diễn biến các phong trào yêu nước được xác lập nhất quán trong các công trình nghiên cứu cận đại của Viện Sử học. Các số liệu kinh tế – nhân khẩu chi tiết và tranh luận đánh giá di sản văn hóa – xã hội thời thuộc địa cần đối chiếu thêm niên giám thống kê Đông Dương và văn kiện lưu trữ gốc.',
    readingTimeMinutes: 14,
    wordCount: 3027,
    updatedAt: '2026-12-01',
    abstract:
      'Gần chín thập kỷ thời cận đại (1858–1945) là giai đoạn Việt Nam mất nền độc lập quân chủ truyền thống để trở thành thuộc địa trong Liên bang Đông Dương của đế quốc Pháp, đồng thời trải qua cuộc chuyển hóa cấu trúc sâu sắc nhất về giai tầng xã hội, đô thị, chữ Quốc ngữ và ý thức quốc gia hiện đại — tạo bối cảnh trực tiếp cho ba làn sóng tìm đường cứu nước nối tiếp nhau từ Cần Vương, Đông Du – Duy Tân đến cách mạng giải phóng dân tộc do Đảng Cộng sản Việt Nam và Mặt trận Việt Minh lãnh đạo.',
    archivalPlate: {
      catalogCode: 'VN-CH09-1884',
      title: 'Cấu trúc Ba Kỳ và Phổ Khuynh hướng Cứu nước',
      eraLabel: '1858 – 1945 (Thuộc địa hóa – Khai thác – Vận động Độc lập)',
      locationLabel: 'Đà Nẵng – Gia Định – Huế – Hà Nội – Hải ngoại',
      caption:
        'Bản tổng hợp cấu trúc hành chính chia ba kỳ (Nam Kỳ thuộc địa, Bắc Kỳ và Trung Kỳ bảo hộ) cùng diễn tiến ba khuynh hướng cứu nước từ sĩ phu phong kiến sang dân chủ tư sản và cách mạng vô sản.',
      attributionNote:
        'Đối chiếu từ Lịch sử Việt Nam thời cận đại (1858–1945) (Viện Sử học), Châu bản triều Nguyễn giai đoạn Tự Đức và Tạp chí Nghiên cứu Lịch sử.',
      motif: 'colonial-map',
    },
    sections: [
      {
        key: 'overview',
        title: 'Tổng quan',
        paragraphs: [
          'Giai đoạn 1858–1945 mở đầu bằng tiếng súng của liên quân Pháp – Tây Ban Nha tại bán đảo Sơn Trà (Đà Nẵng) ngày 1/9/1858 và khép lại bằng cuộc Cách mạng tháng Tám năm 1945. Trong suốt 87 năm ấy, xã hội Việt Nam bị kéo vào quỹ đạo của chủ nghĩa tư bản thực dân phương Tây và trật tự quốc tế hiện đại một cách cưỡng bức nhưng sâu rộng. Không chỉ quyền tự chủ chính trị bị tước đoạt bởi chế độ cai trị chia cắt ba kỳ trong Liên bang Đông Dương, mà toàn bộ thiết chế kinh tế nông nghiệp cổ truyền, nền giáo dục khoa cử Hán học kéo dài gần một thiên niên kỷ và trật tự đẳng cấp sĩ – nông – công – thương cũng từng bước tan rã.',
          'Song hành với nỗi đau mất nước là cuộc đấu tranh bền bỉ và cuộc cách mạng nhận thức chưa từng có của người Việt. Nếu thế kỷ XIX chứng kiến sự thất bại bi tráng của con đường kháng chiến theo hệ tư tưởng quân chủ truyền thống (triều đình Huế và phong trào Cần Vương), thì nửa đầu thế kỷ XX lại là phòng thí nghiệm lịch sử lớn của nhiều mô hình cứu nước hiện đại — từ con đường bạo động cầu viện của Phan Bội Châu, con đường khai sáng dân quyền của Phan Châu Trinh, chủ nghĩa quốc dân của Nguyễn Thái Học cho đến con đường cách mạng vô sản kết hợp giải phóng dân tộc của Nguyễn Ái Quốc – Hồ Chí Minh.',
        ],
        keyPoints: [
          'Quá trình xâm lược kéo dài 26 năm (1858–1884) kết thúc bằng Hòa ước Patenôtre, chia Việt Nam thành ba chế độ pháp lý khác nhau.',
          'Hai cuộc khai thác thuộc địa làm phân hóa mạnh xã hội, sinh ra các giai tầng mới, chữ Quốc ngữ, báo chí hiện đại và ba làn sóng phong trào yêu nước kế tiếp nhau.',
        ],
      },
      {
        key: 'context',
        title: 'Bối cảnh lịch sử',
        paragraphs: [
          'Giữa thế kỷ XIX, đế quốc Pháp dưới thời Hoàng đế Napoléon III đẩy mạnh chiến lược bành trướng thuộc địa tại châu Á nhằm cạnh tranh thị trường, nguyên liệu và căn cứ hải quân với đế quốc Anh. Việt Nam sở hữu vị trí địa – chiến lược then chốt bên Biển Đông và là cửa ngõ sông Mê Kông – sông Hồng hướng vào vùng Tây Nam Trung Quốc rộng lớn. Trong khi đó, nhà nước Đại Nam dưới triều Tự Đức đang suy yếu vì kinh tế đình trệ, thiên tai liên miên, hàng loạt cuộc khởi nghĩa nông dân và sự bảo thủ về quân sự lẫn ngoại giao.',
          'Sang đầu thế kỷ XX, bối cảnh quốc tế tiếp tục tạo ra những làn sóng tư tưởng mới tác động mạnh vào giới trí thức thuộc địa Việt Nam: công cuộc Minh Trị Duy tân ở Nhật Bản và chiến thắng của Nhật trước Nga (1905), phong trào Tân thư ở Trung Quốc (Khang Hữu Vi, Lương Khải Siêu) rồi Cách mạng Tân Hợi (1911), Thế chiến thứ nhất (1914–1918), Cách mạng tháng Mười Nga (1917) và cuối cùng là Thế chiến thứ hai (1939–1945) với sự sụp đổ của chính quyền Pháp tại chính quốc và cuộc tiến quân của phát xít Nhật vào Đông Dương.',
        ],
      },
      {
        key: 'deep_causes',
        title: 'Nguyên nhân sâu xa',
        paragraphs: [
          'Sự mất nước của Việt Nam trước thực dân Pháp không đơn thuần là thất bại của một vài trận đánh mà là sự chênh lệch căn bản giữa hai trình độ phát triển lịch sử: một nhà nước quân chủ nông nghiệp tiểu nông khép kín đối đầu với một đế quốc tư bản công nghiệp hiện đại. Triều đình nhà Nguyễn không giải quyết được mâu thuẫn nội tại giữa nhà nước và nông dân nên không thể huy động sức mạnh chiến tranh nhân dân như thời Trần hay thời Lê; đồng thời sự lệ thuộc vào tư duy Nho giáo cổ điển khiến giới cầm quyền bỏ lỡ thời cơ cải cách kinh tế và kỹ thuật quân sự suốt nửa đầu thế kỷ XIX.',
          'Ở chiều ngược lại, nguyên nhân sâu xa làm bùng phát liên tục các phong trào yêu nước suốt thời Pháp thuộc nằm ở hai mâu thuẫn cơ bản không thể điều hòa trong lòng xã hội thuộc địa nửa phong kiến: mâu thuẫn bao trùm giữa toàn thể dân tộc Việt Nam với chế độ thực dân áp bức, và mâu thuẫn giữa đại đa số nông dân không ruộng với tầng lớp địa chủ bản xứ được bộ máy thuộc địa duy trì làm chỗ dựa cai trị.',
        ],
      },
      {
        key: 'direct_causes',
        title: 'Nguyên nhân trực tiếp',
        paragraphs: [
          'Lấy cớ triều đình Huế thi hành chính sách cấm đạo Công giáo và sát hại một số giáo sĩ phương Tây (đồng thời dựa trên di sản pháp lý mơ hồ từ thời Bá Đa Lộc), liên quân Pháp – Tây Ban Nha nổ súng đánh Đà Nẵng ngày 1/9/1858. Sau khi vấp phải sự kháng cự quyết liệt tại mặt trận Đà Nẵng, Pháp chuyển mũi tiến công vào vựa lúa Gia Định (1859), từng bước cưỡng bức triều đình Huế ký các điều ước nhượng bộ từ Hòa ước Nhâm Tuất (1862) cắt ba tỉnh miền Đông Nam Kỳ, chiếm ba tỉnh miền Tây (1867), đánh Bắc Kỳ hai lần (1873, 1882) cho đến Hiệp ước Harmand (1883) và Hòa ước Patenôtre (6/6/1884).',
          'Sự đầu hàng từng bước của triều đình Huế không dập tắt được ý chí kháng chiến của nhân dân và bộ phận quan lại chủ chiến. Sau biến cố phản công bất thành tại Kinh thành Huế tháng 7/1885, Tôn Thất Thuyết đưa vua Hàm Nghi ra Tân Sở ban Chiếu Cần Vương, trực tiếp thổi bùng cuộc kháng chiến vũ trang rộng khắp cả nước trong hơn một thập kỷ trước khi nhường chỗ cho các phong trào duy tân và cách mạng thế kỷ XX.',
        ],
      },
      {
        key: 'actors',
        title: 'Nhân vật & Lực lượng chủ đạo',
        paragraphs: [
          'Giai đoạn kháng chiến chống xâm lược và Cần Vương ghi dấu những võ tướng và sĩ phu kiên trung như Nguyễn Tri Phương, Hoàng Diệu, Trương Định, Nguyễn Trung Trực, vua Hàm Nghi, Tôn Thất Thuyết, Phan Đình Phùng và thủ lĩnh nông dân Hoàng Hoa Thám (khởi nghĩa Yên Thế kéo dài gần 30 năm). Sang đầu thế kỷ XX, vai trò tiên phong chuyển sang thế hệ sĩ phu cấp tiến tiếp thu Tân thư với hai gương mặt đối sánh kinh điển là Phan Bội Châu (Đông Du, Việt Nam Quang phục hội) và Phan Châu Trinh (Duy Tân, cổ vũ Đông Kinh Nghĩa Thục), cùng nhiều trí thức khai sáng như Lương Văn Can, Huỳnh Thúc Kháng, Trần Quý Cáp.',
          'Từ sau Thế chiến thứ nhất, cơ cấu xã hội thuộc địa sinh ra các lực lượng chính trị mới: tầng lớp tư sản – tiểu tư sản trí thức Tây học (với các tổ chức như Việt Nam Quốc dân Đảng của Nguyễn Thái Học) và giai cấp công nhân non trẻ nhưng tập trung cao tại hầm mỏ, đồn điền, nhà máy. Trong bối cảnh đó, Nguyễn Ái Quốc (Hồ Chí Minh) nổi lên là người kết nối phong trào yêu nước Việt Nam với chủ nghĩa Mác – Lênin và phong trào cộng sản quốc tế, quy tụ đội ngũ cán bộ cách mạng chuyên nghiệp sáng lập Đảng Cộng sản Việt Nam (1930) và Mặt trận Việt Minh (1941).',
        ],
      },
      {
        key: 'chronology',
        title: 'Diễn biến chính',
        paragraphs: [
          'Chặng 1 (1858–1884) — Xâm lược và thuộc địa hóa: Pháp đánh Đà Nẵng (1858), đánh Gia Định (1859), chiếm trọn 6 tỉnh Nam Kỳ (1862–1867), tiến đánh Bắc Kỳ hai lần (1873, 1882) và buộc triều Huế ký Hòa ước Patenôtre (6/6/1884). Năm 1887, Pháp lập Liên bang Đông Dương áp đặt chính sách "chia để trị": Nam Kỳ là thuộc địa trực trị, Bắc Kỳ là xứ nửa bảo hộ, Trung Kỳ là xứ bảo hộ duy trì triều đình Huế trên danh nghĩa.',
          'Chặng 2 (1885–1918) — Cần Vương, Khai thác lần thứ nhất và Các phong trào yêu nước đầu thế kỷ XX: Phong trào Cần Vương diễn ra sôi nổi (Ba Đình, Bãi Sậy, Hương Khê) đến năm 1896, song song với khởi nghĩa Yên Thế (1884–1913). Toàn quyền Paul Doumer triển khai cuộc khai thác thuộc địa lần thứ nhất (1897–1914) với hệ thống đường sắt, cầu cống và các chế độ độc quyền thuế muối – rượu – thuốc phiện nặng nề. Giai đoạn 1904–1908 bùng nổ phong trào Đông Du (Phan Bội Châu), phong trào Duy Tân (Phan Châu Trinh), Đông Kinh Nghĩa Thục (1907) và phong trào chống thuế Trung Kỳ (1908) nhưng đều bị thực dân đàn áp.',
          'Chặng 3 (1919–1945) — Khai thác lần thứ hai, Thành lập Đảng và Tiền đề Cách mạng tháng Tám: Cuộc khai thác thuộc địa lần thứ hai (1919–1929) đổ vốn mạnh vào đồn điền cao su, khai mỏ than – thiếc và ngân hàng. Tháng 2/1930, khởi nghĩa Yên Bái của Việt Nam Quốc dân Đảng thất bại; cũng đầu tháng 2/1930 (3/2/1930), Nguyễn Ái Quốc chủ trì hợp nhất lập Đảng Cộng sản Việt Nam. Tiếp đó là cao trào 1930–1931 (Xô viết Nghệ Tĩnh), phong trào Dân chủ 1936–1939 đòi quyền dân sinh – báo chí. Khi Thế chiến II lan tới Đông Dương, quân Nhật tiến vào năm 1940 đặt nhân dân dưới cảnh "một cổ hai tròng" Pháp – Nhật; tháng 5/1941 Mặt trận Việt Minh được thành lập. Ngày 9/3/1945 Nhật đảo chính lật đổ Pháp; giữa nạn đói Ất Dậu thảm khốc, phong trào kháng Nhật cứu nước dâng cao tạo tiền đề trực tiếp cho Tổng khởi nghĩa tháng Tám 1945.',
        ],
      },
      {
        key: 'analysis',
        title: 'Phân tích chuyên sâu & Quyết định bước ngoặt',
        paragraphs: [
          'Chính sách cai trị của Pháp tại Việt Nam vận hành theo hai nguyên tắc song song: phân rã về hành chính (chia ba kỳ nhằm ngăn chặn khối đoàn kết quốc gia) và khai thác lệ thuộc về kinh tế (biến Đông Dương thành thị trường tiêu thụ hàng hóa chính quốc và nguồn cung cấp nguyên liệu thô như lúa gạo, cao su, than đá, không phát triển công nghiệp nặng bản địa). Tuy nhiên, chính hệ thống hạ tầng giao thông, đô thị mới (Hà Nội, Sài Gòn – Chợ Lớn, Hải Phòng), trường học Pháp – Việt và đặc biệt là sự phổ cập chữ Quốc ngữ cùng báo chí hiện đại lại tạo ra công cụ truyền thông đại chúng hiệu quả chưa từng có để ý thức dân tộc hiện đại vượt qua ranh giới vùng miền.',
          'Bước ngoặt quyết định của phong trào giải phóng dân tộc nằm ở sự chuyển hóa từ các phong trào đơn lẻ sang chiến lược đại đoàn kết có tổ chức chặt chẽ. Thất bại của Cần Vương chứng tỏ ngọn cờ "trung quân" không còn tập hợp được xã hội đang hiện đại hóa; thất bại của Đông Du, Duy Tân và Yên Bái cho thấy cả việc trông cậy vào ngoại viện đế quốc, trông chờ cải cách từ chính quyền thuộc địa lẫn khởi nghĩa manh động thiếu cơ sở quần chúng đều rơi vào bế tắc. Quyết định thành lập Đảng Cộng sản Việt Nam (1930) và đặc biệt là sự điều chỉnh chiến lược đặt nhiệm vụ giải phóng dân tộc lên hàng đầu với việc lập Mặt trận Việt Minh (1941) đã giải quyết được bài toán kết hợp lực lượng nông dân, công nhân, trí thức và tiểu tư sản thành một mặt trận thống nhất đủ năng lực chớp thời cơ năm 1945.',
        ],
      },
      {
        key: 'outcomes',
        title: 'Kết quả trực tiếp',
        paragraphs: [
          'Về mặt kinh tế – xã hội, đến năm 1945 Việt Nam không còn là một xã hội nông nghiệp quân chủ thuần nhất mà trở thành một xã hội thuộc địa nửa phong kiến có cấu trúc phân tầng phức tạp: hơn 90% dân số vẫn là nông dân nghèo chịu sưu cao thuế nặng và nạn đói nghiêm trọng (đỉnh điểm là nạn đói Ất Dậu 1945), nhưng đồng thời đã hình thành mạng lưới đô thị hiện đại, giai cấp công nhân, giới trí thức Tây học, báo chí, văn học hiện đại (Thơ Mới, Tự Lực Văn Đoàn, văn học hiện thực phê phán) và nền mỹ thuật – kiến trúc Đông Dương giao thoa Đông – Tây.',
          'Về mặt chính trị, cuộc khủng hoảng kéo dài gần nửa thế kỷ về đường lối cứu nước đã được giải quyết dứt điểm với ưu thế tổ chức tuyệt đối thuộc về Mặt trận Việt Minh trước khi phát xít Nhật đầu hàng Đồng minh tháng 8/1945.',
        ],
      },
      {
        key: 'long_term_impact',
        title: 'Hệ quả lâu dài',
        paragraphs: [
          'Di sản văn hóa có sức ảnh hưởng sâu rộng nhất của thời kỳ cận đại là sự thắng thế hoàn toàn của chữ Quốc ngữ Latinh thay cho chữ Hán – chữ Nôm sau khi chế độ khoa cử Nho học bị bãi bỏ hoàn toàn năm 1919. Dù ban đầu chính quyền thuộc địa muốn dùng chữ Quốc ngữ để cắt đứt ảnh hưởng văn hóa Hán học truyền thống, chính các nhà yêu nước và trí thức Việt Nam (từ Đông Kinh Nghĩa Thục đến Hội Truyền bá Quốc ngữ) đã biến chữ Quốc ngữ thành vũ khí nâng cao dân trí, thống nhất ngôn ngữ quốc gia và hiện đại hóa tư duy khoa học – văn học Việt Nam suốt thế kỷ XX và XXI.',
          'Ở chiều ngược lại, di chứng của chính sách chia cắt ba kỳ, cơ cấu kinh tế nông nghiệp mất cân đối và những vết rạn tư tưởng giữa các khuynh hướng chính trị khác nhau đầu thế kỷ XX cũng để lại nhiều bài toán phức tạp kéo dài sang giai đoạn hậu năm 1945.',
        ],
      },
      {
        key: 'significance',
        title: 'Ý nghĩa lịch sử',
        paragraphs: [
          'Thời kỳ 1858–1945 khẳng định sức sống phi thường của bản sắc dân tộc Việt Nam trước một trong những biến cố đứt gãy sâu sắc nhất lịch sử: dù mất độc lập gần một thế kỷ và đối mặt với chiến lược chia để trị tinh vi, ý thức thống nhất quốc gia từ Bắc chí Nam không bị xóa nhòa mà trái lại được tái cấu trúc theo tinh thần quốc gia – dân tộc hiện đại.',
          'Giai đoạn này cũng cho thấy chiều sâu trí tuệ của nhiều thế hệ trí thức Việt Nam — từ các sĩ phu Nho học sẵn sàng tự vượt qua chính mình như Phan Bội Châu, Phan Châu Trinh đến lớp trí thức cách mạng thế hệ mới — trong hành trình vừa tiếp thu giá trị khai sáng và hiện đại của nhân loại, vừa kiên trì đấu tranh cho quyền tự quyết của dân tộc.',
        ],
      },
      {
        key: 'debates',
        title: 'Những điểm còn tranh luận học thuật',
        paragraphs: [
          'Một trong những cuộc thảo luận học thuật thú vị nhất là so sánh hai con đường cứu nước của Phan Bội Châu và Phan Châu Trinh đầu thế kỷ XX. Nếu sử học thời kỳ trước thường nhấn mạnh tính hạn chế "cải lương" của Phan Châu Trinh so với tinh thần bạo động của Phan Bội Châu, thì các nghiên cứu hiện đại nhìn nhận hai ông như hai mặt bổ sung cho nhau trong tiến trình khai sáng dân tộc: Phan Bội Châu giải bài toán tổ chức cách mạng và ý chí giành độc lập, còn Phan Châu Trinh đặt nền móng tư tưởng lâu dài về dân quyền, pháp quyền, giáo dục hiện đại và phê phán chuyên chế.',
          'Thứ hai là cuộc tranh luận quốc tế và trong nước về "tác động hai mặt của chủ nghĩa thực dân" đối với quá trình hiện đại hóa Việt Nam. Một số tác giả phương Tây từng nhấn mạnh vai trò của Pháp trong xây dựng đường sắt, cảng biển, quy hoạch đô thị và phổ biến khoa học Tây phương; ngược lại, đa số giới sử học Việt Nam và các nhà nghiên cứu hậu thực dân chỉ ra rằng hạ tầng đó được thiết kế trước hết phục vụ mục tiêu khai thác thuộc địa bằng sức lao động cưỡng bức và thuế khóa khắc nghiệt, khiến mức sống đại đa số nông dân suy giảm và tỷ lệ mù chữ đến năm 1945 vẫn trên 90%. Mọi đánh giá định lượng cụ thể về năng suất, ngân sách và thương vong (đặc biệt số liệu nạn nhân nạn đói Ất Dậu 1945) cần tiếp tục đối chiếu thận trọng với niên giám thống kê Đông Dương và hồ sơ lưu trữ gốc.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Đánh giá đa chiều về Khai sáng đầu thế kỷ XX và Di sản Thuộc địa',
          body: 'Phân tích thời Pháp thuộc đòi hỏi tách bạch rạch ròi giữa bản chất áp bức – khai thác của chế độ thực dân với năng lực tiếp biến chủ động của trí thức và nhân dân Việt Nam trong việc biến chữ Quốc ngữ, báo chí và tư tưởng hiện đại thành công cụ tự giải phóng.',
        },
      },
    ],
    sourceIds: [
      'src-phapthuoc-nghiencuu',
      'src-chauban-nguyen',
      'src-viensuhoc-lsvn',
      'src-tapchi-ncls',
    ],
    figureIds: [
      'fig-minh-mang',
      'fig-phan-boi-chau',
      'fig-phan-chau-trinh',
      'fig-ho-chi-minh',
    ],
    eventIds: [
      'evt-phap-tan-cong-da-nang-1858',
      'evt-hoa-uoc-patenotre-1884',
      'evt-can-vuong-dong-du-duy-tan-1885',
      'evt-thanh-lap-dcsvn-1930',
    ],
    relatedArticleIds: ['art-ch08', 'art-ch10'],
  },
  {
    id: 'art-ch10',
    slug: 'viet-nam-tu-1945-den-nay',
    periodId: 'ch-10',
    title: 'Việt Nam từ năm 1945 đến nay: Độc lập, Thống nhất và Công cuộc Đổi Mới (Cập nhật nghiên cứu đến 2026)',
    subtitle:
      'Từ Tuyên ngôn Độc lập 2/9/1945, ba thập kỷ chiến tranh bảo vệ chủ quyền và thống nhất đất nước đến bốn thập kỷ Đổi Mới, hội nhập quốc tế và những thách thức thế kỷ XXI',
    timeframe: '1945 – 2026',
    location: 'Toàn lãnh thổ Việt Nam và các diễn đàn ngoại giao quốc tế (Genève, Paris, ASEAN, WTO)',
    domains: [
      'Chính trị & Nhà nước',
      'Quân sự & Bảo vệ lãnh thổ',
      'Ngoại giao & Hội nhập',
      'Kinh tế & Thương mại',
      'Xã hội & Pháp luật',
    ],
    epistemicKind: 'fact',
    verificationStatus: 'needs_primary_check',
    verificationNote:
      'Mốc cập nhật nghiên cứu (research cutoff): 2026-12. Các sự kiện lõi 1945–1986 đạt đồng thuận sử học cao, tuy nhiên nhiều văn kiện gốc 1945–1946, hồ sơ ngoại giao giải mật quanh Hiệp định Genève (1954) – Paris (1973), cũng như số liệu kinh tế – xã hội giai đoạn 2020–2026 được đánh dấu cần kiểm chứng trực tiếp tại Trung tâm Lưu trữ quốc gia và Niên giám Thống kê chính thức.',
    researchCutoff: '2026-12',
    readingTimeMinutes: 15,
    wordCount: 3221,
    updatedAt: '2026-12-01',
    abstract:
      'Hơn tám thập kỷ kể từ Cách mạng tháng Tám năm 1945 đến mốc nghiên cứu tháng 12/2026 là chương lịch sử đầy bi tráng và biến chuyển sâu sắc nhất của Việt Nam hiện đại: từ sự ra đời của nhà nước cộng hòa độc lập (2/9/1945), ba mươi năm chiến tranh khốc liệt gắn liền với tiến trình phi thực dân hóa và Chiến tranh Lạnh (1945–1975), giai đoạn hậu chiến đầy thử thách (1975–1986), đến bước ngoặt Đổi Mới (1986) đưa Việt Nam trở thành nền kinh tế mở hội nhập sâu rộng vào cộng đồng quốc tế.',
    archivalPlate: {
      catalogCode: 'VN-CH10-2026',
      title: 'Hồ sơ Việt Nam Hiện đại (1945 – 2026)',
      eraLabel: '1945 – 2026 (Độc lập – Thống nhất – Đổi Mới — Cutoff 2026-12)',
      locationLabel: 'Hà Nội – Điện Biên Phủ – TP. Hồ Chí Minh – Hội nhập toàn cầu',
      caption:
        'Khung tổng hợp các văn kiện và cột mốc lịch sử đương đại từ Tuyên ngôn Độc lập (1945), Hiệp định Genève (1954), Hiệp định Paris (1973), Thống nhất (1975) đến 40 năm Đổi Mới (1986–2026).',
      attributionNote:
        'Mốc nghiên cứu 2026-12. Tham chiếu Tư liệu lưu trữ 1945, Văn kiện Genève 1954 & Paris 1973, Văn kiện Đại hội VI (1986) và Bộ Lịch sử Việt Nam. Các tư liệu lưu trữ gốc và thống kê giai đoạn sau 2020 được đánh dấu cần đối chiếu trực tiếp.',
      motif: 'archive-folio',
    },
    sections: [
      {
        key: 'overview',
        title: 'Tổng quan',
        paragraphs: [
          'Lịch sử Việt Nam từ tháng 8/1945 đến mốc cập nhật nghiên cứu tháng 12/2026 (cutoff: 2026-12) có thể được nhìn nhận như hai nửa hành trình nối tiếp và định hình lẫn nhau. Ba mươi năm đầu tiên (1945–1975) là cuộc đấu tranh sinh tử để xác lập chủ quyền quốc gia, chấm dứt hoàn toàn sự hiện diện quân sự của các cường quốc phương Tây và hoàn thành thống nhất lãnh thổ sau hai cuộc chiến tranh tàn khốc. Năm thập kỷ tiếp theo (1975–2026), đặc biệt kể từ bước ngoặt Đại hội VI tháng 12/1986, là hành trình chuyển đổi thể chế kinh tế – xã hội từ cơ chế kế hoạch hóa tập trung bao cấp sang kinh tế thị trường định hướng xã hội chủ nghĩa, phá vỡ thế bao vây cấm vận và hội nhập ngày càng sâu rộng vào chuỗi giá trị toàn cầu.',
          'Do tính chất là lịch sử đương đại vẫn đang tiếp diễn và một số phông tài liệu ngoại giao, quân sự quốc tế cùng thống kê kinh tế giai đoạn gần đây vẫn tiếp tục được giải mật hoặc hiệu chỉnh, chương này áp dụng nguyên tắc minh bạch sử liệu nghiêm ngặt: phân định rõ các mốc sự kiện đã đạt đồng thuận sử học quốc tế với những vấn đề còn nhiều cách diễn giải học thuật và những chỉ số giai đoạn 2020–2026 cần kiểm chứng trực tiếp từ Niên giám Thống kê và văn kiện lưu trữ gốc.',
        ],
        keyPoints: [
          'Hai trục lớn của lịch sử hiện đại: Độc lập & Thống nhất quốc gia (1945–1975) và Tái thiết, Đổi Mới & Hội nhập quốc tế (1975–2026).',
          'Mốc cập nhật nghiên cứu: 2026-12; các tư liệu lưu trữ sơ cấp (1945–1946, 1954, 1973) và dữ liệu thống kê gần đây cần đối chiếu trực tiếp tại cơ quan lưu trữ và thống kê chính thức.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Lưu ý Phương pháp Lịch sử Đương đại (Cutoff 2026-12)',
          body: 'Bài viết tổng hợp khung sử liệu đến mốc 2026-12. Mọi văn kiện hành chính 1945–1946, biên bản ngoại giao giải mật quanh Hiệp định Genève (1954) – Paris (1973) và số liệu kinh tế – xã hội giai đoạn 2020–2026 đều được ghi nhận ở mức tham chiếu thư mục (needs_direct_inspection) để người đọc đối chiếu trực tiếp với nguồn gốc khi trích dẫn chuyên sâu.',
        },
      },
      {
        key: 'context',
        title: 'Bối cảnh lịch sử',
        paragraphs: [
          'Tháng 8/1945, Chiến tranh thế giới thứ hai kết thúc với sự đầu hàng vô điều kiện của phát xít Nhật, tạo ra một khoảng thời cơ lịch sử ngắn ngủi trước khi quân Đồng minh (Anh ở phía Nam vĩ tuyến 16, Trung Hoa Dân Quốc ở phía Bắc) tiến vào Đông Dương giải giáp quân Nhật và thực dân Pháp tìm cách quay trở lại tái chiếm thuộc địa. Trong thập niên 1950–1970, tiến trình giải phóng dân tộc của Việt Nam bị cuốn sâu vào tâm điểm của Chiến tranh Lạnh giữa khối Xã hội chủ nghĩa (Liên Xô, Trung Quốc) và khối Tư bản chủ nghĩa do Hoa Kỳ đứng đầu, biến một cuộc đấu tranh giải phóng thuộc địa thành điểm nóng địa – chính trị toàn cầu.',
          'Từ nửa sau thập niên 1980 đến đầu thế kỷ XXI, bối cảnh quốc tế một lần nữa đảo chiều mạnh mẽ: khủng hoảng và sự tan rã của hệ thống Xã hội chủ nghĩa ở Đông Âu và Liên Xô (1989–1991), xu thế hòa hoãn khu vực Đông Nam Á sau khi giải quyết vấn đề Campuchia, làn sóng toàn cầu hóa thương mại, cách mạng công nghệ số và những dịch chuyển địa – kinh tế mới tại khu vực Ấn Độ Dương – Thái Bình Dương đến năm 2026.',
        ],
      },
      {
        key: 'deep_causes',
        title: 'Nguyên nhân sâu xa',
        paragraphs: [
          'Hai cuộc chiến tranh kéo dài suốt ba thập kỷ (1945–1975) bắt nguồn từ mâu thuẫn sâu sắc giữa khát vọng độc lập – thống nhất toàn vẹn của dân tộc Việt Nam với tham vọng duy trì thuộc địa cũ của Pháp (1945–1954) và chiến lược ngăn chặn chủ nghĩa cộng sản theo "thuyết Domino" của Hoa Kỳ trong khuôn khổ Chiến tranh Lạnh (1954–1975).',
          'Trong khi đó, bước ngoặt Đổi Mới năm 1986 xuất phát từ khủng hoảng cấu trúc của mô hình kinh tế kế hoạch hóa tập trung quan liêu bao cấp kéo dài trong điều kiện hậu chiến bị tàn phá nặng nề, nguồn viện trợ quốc tế suy giảm, xung đột biên giới và bao vây cấm vận kéo dài. Cơ chế quản lý hành chính mệnh lệnh triệt tiêu động lực sản xuất của nông dân và doanh nghiệp, buộc xã hội và giới lãnh đạo phải tìm kiếm một mô hình phát triển mới dựa trên thực tiễn đời sống.',
        ],
      },
      {
        key: 'direct_causes',
        title: 'Nguyên nhân trực tiếp',
        paragraphs: [
          'Sự đầu hàng của Nhật Bản (15/8/1945) và tình trạng tê liệt của chính quyền thân Nhật Trần Trọng Kim là điều kiện trực tiếp để Quốc dân Đại hội Tân Trào và Mặt trận Việt Minh phát động Tổng khởi nghĩa giành chính quyền trên cả nước trong nửa cuối tháng 8/1945. Sau đó, dù Chính phủ Việt Nam Dân chủ Cộng hòa nỗ lực thương lượng hòa bình (Hiệp định Sơ bộ 6/3/1946 và Tạm ước 14/9/1946), các hành động khiêu khích quân sự và tối hậu thư đòi giải giáp của thực dân Pháp tại Hải Phòng – Hà Nội đã trực tiếp dẫn tới Toàn quốc kháng chiến đêm 19/12/1946.',
          'Sau Hiệp định Genève (7/1954), việc cuộc tổng tuyển cử thống nhất dự kiến vào tháng 7/1956 không được tổ chức — kèm theo sự hình thành chính thể Việt Nam Cộng hòa ở miền Nam với sự hậu thuẫn trực tiếp của Hoa Kỳ — đã làm đất nước chia cắt kéo dài, châm ngòi cho cuộc chiến tranh 1954–1975. Đến giữa thập niên 1980, cuộc cải cách giá – lương – tiền năm 1985 không thành công khiến lạm phát phi mã ở mức ba chữ số và đời sống nhân dân rơi vào cực kỳ khó khăn, trở thành cú hích trực tiếp thúc đẩy Đại hội VI (12/1986) chính thức thông qua đường lối Đổi Mới toàn diện.',
        ],
      },
      {
        key: 'actors',
        title: 'Nhân vật & Lực lượng chủ đạo',
        paragraphs: [
          'Giai đoạn 1945–1975 gắn liền với vai trò lãnh đạo của Chủ tịch Hồ Chí Minh — biểu tượng của ý chí độc lập và đường lối ngoại giao mềm dẻo — cùng Đại tướng Võ Nguyên Giáp (Tổng Tư lệnh Quân đội Nhân dân Việt Nam, người chỉ huy chiến thắng Điện Biên Phủ), Thủ tướng Phạm Văn Đồng, các nhà lãnh đạo chủ chốt như Trường Chinh, Lê Duẩn, Nguyễn Thị Bình (trưởng đoàn đàm phán Mặt trận Dân tộc Giải phóng / Chính phủ Cách mạng lâm thời tại Paris), cùng hàng triệu chiến sĩ, thanh niên xung phong và nhân dân hai miền.',
          'Giai đoạn khởi xướng Đổi Mới (1986) ghi dấu sự kết hợp giữa các sáng kiến "phá rào" thực tiễn từ cơ sở (như mô hình khoán hộ nông nghiệp ở Vĩnh Phúc, Hải Phòng, đổi mới sản xuất ở TP. Hồ Chí Minh, Long An) với quyết tâm cải cách ở cấp lãnh đạo cao nhất như Tổng Bí thư Nguyễn Văn Linh, Trường Chinh (giai đoạn chuẩn bị văn kiện Đại hội VI) và Thủ tướng Võ Văn Kiệt. Từ thập niên 1990 đến 2026, động lực phát triển mở rộng sang khu vực kinh tế tư nhân trong nước, cộng đồng doanh nhân, nông dân sản xuất hàng hóa, tầng lớp trí thức – kỹ sư công nghệ và nguồn lực người Việt Nam ở nước ngoài.',
        ],
      },
      {
        key: 'chronology',
        title: 'Diễn biến chính',
        paragraphs: [
          'Giai đoạn 1945–1954 (Độc lập và Kháng chiến chống Pháp): Tổng khởi nghĩa tháng Tám thành công; ngày 2/9/1945 Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa. Năm 1946 diễn ra Tổng tuyển cử Quốc hội khóa I (6/1/1946) và thông qua Hiến pháp 1946. Kháng chiến toàn quốc bùng nổ ngày 19/12/1946, trải qua các chiến dịch Việt Bắc (1947), Biên giới (1950) đến chiến thắng lịch sử Điện Biên Phủ (7/5/1954), dẫn tới ký kết Hiệp định Genève (20–21/7/1954) lập giới tuyến quân sự tạm thời tại vĩ tuyến 17.',
          'Giai đoạn 1954–1975 (Chia cắt và Thống nhất đất nước): Miền Bắc tiến hành cải cách ruộng đất (với cả thành tựu xóa bỏ chế độ địa chủ lẫn sai lầm nghiêm trọng phải sửa sai năm 1956) và xây dựng hậu phương xã hội chủ nghĩa; miền Nam chịu sự đối đầu giữa chính quyền Việt Nam Cộng hòa được Mỹ viện trợ với phong trào đấu tranh cách mạng (Đồng Khởi 1959–1960, Mặt trận Dân tộc Giải phóng miền Nam Việt Nam 1960). Hoa Kỳ leo thang chiến tranh cục bộ (1965) và ném bom miền Bắc; cuộc Tổng tiến công Tết Mậu Thân (1968) làm đảo lộn chiến lược của Washington và mở ra đàm phán Paris. Sau trận "Điện Biên Phủ trên không" tháng 12/1972, Hiệp định Paris được ký kết ngày 27/1/1973 buộc Mỹ rút quân. Cuộc Tổng tiến công mùa Xuân 1975 kết thúc bằng Chiến dịch Hồ Chí Minh ngày 30/4/1975; đến tháng 7/1976 đất nước thống nhất về mặt nhà nước với tên gọi Cộng hòa Xã hội Chủ nghĩa Việt Nam.',
          'Giai đoạn 1975–2026 (Hậu chiến, Đổi Mới và Hội nhập): Thập niên 1975–1986 chứng kiến những khó khăn dồn dập về kinh tế bao cấp, chiến tranh bảo vệ biên giới Tây Nam (1978–1979) và biên giới phía Bắc (1979) cùng lệnh cấm vận quốc tế. Tháng 12/1986, Đại hội VI khởi xướng Công cuộc Đổi Mới; Nghị quyết 10 (Khoán 10, 1988) giải phóng mạnh mẽ nông nghiệp. Việt Nam lần lượt bình thường hóa quan hệ với Trung Quốc (1991), Hoa Kỳ (1995), gia nhập ASEAN (1995), APEC (1998), WTO (2007), ký kết nhiều hiệp định thương mại tự do thế hệ mới (CPTPP, EVFTA) và nâng cấp quan hệ Đối tác Chiến lược Toàn diện với nhiều cường quốc. Bước sang thập niên 2020 đến mốc nghiên cứu 2026-12, Việt Nam vượt qua tác động của đại dịch COVID-19, đẩy mạnh công nghiệp chế biến – điện tử, chuyển đổi số, phát triển hạ tầng chiến lược và sắp xếp tinh gọn bộ máy hành chính.',
        ],
      },
      {
        key: 'analysis',
        title: 'Phân tích chuyên sâu & Quyết định bước ngoặt',
        paragraphs: [
          'Trong lịch sử quân sự – ngoại giao 1945–1975, hai quyết định bước ngoặt mang tầm chiến lược kinh điển là quyết định của Đại tướng Võ Nguyên Giáp chuyển phương châm tác chiến tại Điện Biên Phủ (1/1954) từ "đánh nhanh, thắng nhanh" sang "đánh chắc, tiến chắc" — bảo đảm thắng lợi quyết định buộc Pháp ngồi vào bàn đàm phán Genève — và chiến lược "vừa đánh vừa đàm" suốt gần năm năm tại Hội nghị Paris (1968–1973) nhằm tách rời yếu tố quân sự Hoa Kỳ khỏi chiến trường trước khi tiến hành trận quyết chiến cuối cùng năm 1975.',
          'Trong giai đoạn hòa bình, quyết định có ý nghĩa sinh tử nhất là tư duy "nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật" của Đại hội VI (12/1986). Thay vì cải cách nửa vời trong khuôn khổ kế hoạch hóa cũ, Việt Nam đã chấp nhận nền kinh tế nhiều thành phần, trao quyền sử dụng ruộng đất lâu dài cho hộ nông dân, mở cửa thu hút đầu tư nước ngoài (Luật Đầu tư nước ngoài 1987) và chuyển từ chính sách đối ngoại theo khối ý thức hệ sang đường lối "đa phương hóa, đa dạng hóa, làm bạn với tất cả các nước". Chính sự kết hợp giữa cải cách kinh tế bên trong và mở cửa ngoại giao bên ngoài đã giúp Việt Nam tránh được kịch bản sụp đổ kinh tế đầu thập niên 1990 và duy trì tăng trưởng bền bỉ suốt bốn thập kỷ.',
        ],
      },
      {
        key: 'outcomes',
        title: 'Kết quả trực tiếp',
        paragraphs: [
          'Thắng lợi giai đoạn 1945–1975 đã đem lại nền độc lập hoàn toàn và sự thống nhất lãnh thổ từ Lũng Cú đến đất mũi Cà Mau sau hơn một thế kỷ chịu sự can thiệp và chia cắt của ngoại bang, song cũng phải đánh đổi bằng tổn thất nhân mạng hàng triệu người, sự tàn phá nặng nề về hạ tầng – sinh thái (bao gồm di chứng chất độc da cam/dioxin và bom mìn còn sót lại) cùng vết thương tâm lý hậu chiến sâu sắc.',
          'Bốn thập kỷ Đổi Mới (1986–2026) đã tạo nên một trong những câu chuyện giảm nghèo và chuyển đổi kinh tế ấn tượng nhất châu Á: từ một quốc gia thiếu lương thực bị bao vây cấm vận, Việt Nam trở thành nước xuất khẩu nông sản – công nghiệp chế biến lớn, gia nhập nhóm nước thu nhập trung bình, nâng cao rõ rệt tuổi thọ trung bình, tỷ lệ phổ cập giáo dục và vị thế ngoại giao quốc tế. (Lưu ý kiểm chứng: các chỉ số GDP, thu nhập bình quân đầu người và cơ cấu thương mại cụ thể từng năm giai đoạn 2020–2026 cần tra cứu trực tiếp tại Niên giám Thống kê của Tổng cục Thống kê).',
        ],
      },
      {
        key: 'long_term_impact',
        title: 'Hệ quả lâu dài',
        paragraphs: [
          'Việt Nam bước vào nửa sau thập niên 2020 với một diện mạo hoàn toàn mới: một quốc gia có quy mô dân số khoảng trăm triệu người, độ mở thương mại thuộc hàng cao nhất thế giới, kết nối chặt chẽ vào mạng lưới sản xuất toàn cầu và giữ vai trò tích cực trong cấu trúc khu vực ASEAN. Đồng thời, quá trình đô thị hóa và hội nhập cũng làm thay đổi sâu sắc cấu trúc gia đình, lối sống, truyền thông và hệ giá trị của các thế hệ trẻ sinh ra trong hòa bình.',
          'Bên cạnh thành tựu, lịch sử đương đại đặt ra hàng loạt thách thức cấu trúc dài hạn: nguy cơ rơi vào "bẫy thu nhập trung bình" nếu không bứt phá về năng suất lao động và khoa học công nghệ nội sinh; tốc độ già hóa dân số nhanh; áp lực cải cách thể chế, phòng chống tham nhũng và hoàn thiện nhà nước pháp quyền; biến đổi khí hậu đe dọa trực tiếp vùng đồng bằng sông Cửu Long; và yêu cầu giữ vững môi trường hòa bình, bảo vệ chủ quyền hợp pháp trên Biển Đông trong bối cảnh cạnh tranh chiến lược giữa các cường quốc.',
        ],
      },
      {
        key: 'significance',
        title: 'Ý nghĩa lịch sử',
        paragraphs: [
          'Nhìn tổng thể từ năm 1945 đến năm 2026, lịch sử Việt Nam hiện đại minh chứng cho sức bền phi thường của một quốc gia nhỏ nhưng giàu ý chí tự chủ trước các biến động địa – chính trị khốc liệt nhất của thế kỷ XX và XXI. Chiến thắng Điện Biên Phủ năm 1954 và tiến trình giải phóng dân tộc của Việt Nam đã góp phần thúc đẩy phong trào phi thực dân hóa tại châu Á và châu Phi.',
          'Còn kinh nghiệm của bốn thập kỷ Đổi Mới kể từ năm 1986 lại khẳng định một quy luật thực tiễn sâu sắc: bản lĩnh đổi mới tư duy, dũng cảm sửa chữa sai lầm từ thực tế đời sống nhân dân và chủ động hội nhập quốc tế bình đẳng chính là điều kiện quyết định để biến độc lập chính trị thành sự phồn vinh bền vững của quốc gia.',
        ],
      },
      {
        key: 'debates',
        title: 'Những điểm còn tranh luận học thuật',
        paragraphs: [
          'Vì nhiều nhân chứng và hệ quả chính sách vẫn còn hiện hữu, lịch sử Việt Nam từ 1945 đến 2026 là lĩnh vực có nhiều cuộc đối thoại học thuật đa chiều giữa sử học trong nước và sử học quốc tế. Thứ nhất, về thắng lợi nhanh chóng của Cách mạng tháng Tám 1945, nhiều sử gia phương Tây từng nhấn mạnh thuyết "khoảng trống quyền lực" sau khi Nhật đầu hàng Đồng minh, trong khi sử học Việt Nam nhấn mạnh vai trò quyết định của 15 năm chuẩn bị tổ chức (1930–1945) và mạng lưới cơ sở sâu rộng của Mặt trận Việt Minh — thời cơ chỉ phát huy tác dụng khi có chủ thể đủ sức nắm bắt.',
          'Thứ hai, về Hiệp định Genève 1954 và bản chất cuộc chiến 1954–1975: các tài liệu ngoại giao được giải mật từ nhiều phía (Pháp, Mỹ, Liên Xô, Trung Quốc và Việt Nam) cho thấy bức tranh phức hợp về sức ép của các cường quốc đối với Việt Nam tại Genève năm 1954. Trong giới nghiên cứu quốc tế, cuộc chiến 1954–1975 được tiếp cận qua nhiều lăng kính đồng thời: sử học Việt Nam khẳng định bản chất cốt lõi là cuộc kháng chiến chống Mỹ, giải phóng miền Nam, thống nhất đất nước; trong khi nhiều học giả quốc tế bổ sung phân tích về chiều cạnh Chiến tranh Lạnh toàn cầu và xung đột ý thức hệ nội bộ giữa hai thể chế chính trị miền Bắc – miền Nam.',
          'Thứ ba, về động lực của Công cuộc Đổi Mới 1986, giới kinh tế – sử học vẫn trao đổi sâu về tương tác giữa sáng kiến cải cách "từ dưới lên" (hiện tượng phá rào ở các địa phương cuối thập niên 1970 – đầu 1980) và vai trò hợp thức hóa, định hướng "từ trên xuống" của Đại hội VI (1986). Cuối cùng, với giai đoạn rất gần (2020–2026, mốc cập nhật 2026-12), các nhà sử học lưu ý cần duy trì độ lùi thời gian và tiếp tục kiểm chứng trực tiếp các văn kiện lưu trữ gốc cũng như bộ số liệu thống kê chính thức trước khi đưa ra những kết luận lịch sử mang tính chung cục.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Kiểm chứng Tư liệu Hiện đại & Tranh luận Sử học Quốc tế',
          body: 'Các văn kiện lưu trữ 1945–1946 (src-luutruqg-1945), hồ sơ ngoại giao Genève 1954 – Paris 1973 (src-hiepdinh-geneve-paris) và số liệu tổng kết Đổi Mới đến mốc 2026-12 (src-doimoi-1986) được gắn trạng thái cần đối chiếu trực tiếp (needs_direct_inspection). Khi nghiên cứu chuyên sâu, cần đọc song song tư liệu lưu trữ Việt Nam và các hồ sơ giải mật quốc tế.',
        },
      },
    ],
    sourceIds: [
      'src-luutruqg-1945',
      'src-hiepdinh-geneve-paris',
      'src-doimoi-1986',
      'src-viensuhoc-lsvn',
      'src-baotang-lsqg',
      'src-tapchi-ncls',
    ],
    figureIds: ['fig-ho-chi-minh', 'fig-vo-nguyen-giap'],
    eventIds: [
      'evt-cach-mang-thang-tam-1945',
      'evt-hiep-dinh-geneve-1954',
      'evt-hiep-dinh-paris-1973',
      'evt-thong-nhat-dat-nuoc-1975',
      'evt-cong-cuoc-doi-moi-1986',
    ],
    relatedArticleIds: ['art-ch09', 'art-ch08'],
  },
];
