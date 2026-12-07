import type { ArticleRecord, EventRecord, FigureRecord } from '../types/library';

export const ANCIENT_FIGURES: FigureRecord[] = [
  {
    id: 'fig-hung-vuong',
    name: 'Hùng Vương',
    otherNames: ['Các vua Hùng', 'Hùng Vương thập bát thế (theo truyền thuyết)'],
    lifespan: 'Không xác định niên đại cá nhân (truyền thống huyền sử gắn với thiên niên kỷ I TCN)',
    role: 'Biểu tượng thủ lĩnh dựng nước Văn Lang trong truyền thuyết và ký ức tập thể dân tộc',
    periodId: 'ch-02',
    dynastyName: 'Thời đại Hùng Vương – Văn Lang (truyền thuyết & khảo cổ học sơ sử)',
    epistemicKind: 'legend',
    verificationStatus: 'legend_and_tradition',
    summary:
      'Danh xưng chỉ các thế hệ thủ lĩnh của cộng đồng người Lạc Việt thời kỳ hình thành nhà nước sơ khai Văn Lang, được lưu truyền sâu rộng qua thần thoại, ngọc phả và chính sử trung đại.',
    biography:
      'Trong các bộ sử biên niên thế kỷ XV như Đại Việt sử ký toàn thư (phần Ngoại kỷ) và các văn bản truyền thuyết như Lĩnh Nam chích quái, Hùng Vương được chép là dòng dõi Lạc Long Quân và Âu Cơ, lập quốc hiệu Văn Lang, đóng đô ở vùng Phong Châu (Phú Thọ ngày nay) và truyền qua 18 đời. Tuy nhiên, sử học và khảo cổ học hiện đại khẳng định con số "18 đời" hay mốc khởi đầu năm 2879 TCN là lớp kiến tạo mang tính biểu tượng của truyền thuyết và sử học trung đại, không phải niên biểu triều đại đã được kiểm chứng. Cốt lõi lịch sử phía sau danh xưng Hùng Vương là một tầng lớp thủ lĩnh thực sự đã tồn tại trong không gian Văn hóa Đông Sơn (khoảng thế kỷ VII–III TCN), lãnh đạo liên minh các bộ lạc Lạc Việt trong công cuộc trị thủy sông Hồng, tổ chức sản xuất nông nghiệp lúa nước và bảo vệ cộng đồng.',
    keyContributions: [
      'Là biểu tượng hội tụ của ý thức cội nguồn chung ("đồng bào") trong văn hóa và lịch sử Việt Nam.',
      'Phản ánh bước chuyển từ xã hội bộ lạc phân tán sang mô hình liên minh bộ lạc và nhà nước sơ khai ở lưu vực sông Hồng.',
      'Gắn liền với không gian văn minh nông nghiệp lúa nước, kỹ nghệ đúc đồng thau và sinh hoạt nghi lễ thời Đông Sơn.',
    ],
    historiographyNote:
      'Cần phân biệt rạch ròi giữa nhân vật truyền thuyết (Hùng Vương 18 đời, niên đại 2879 TCN) với thực thể xã hội – khảo cổ được chứng minh qua hệ thống di tích Phùng Nguyên – Đông Sơn. Không sử dụng niên đại huyền sử như dữ kiện lịch sử thực chứng.',
    sourceIds: ['src-dvsktt', 'src-nxukhxh-vanlang', 'src-khaoco-dongson', 'src-viensuhoc-lsvn'],
    relatedArticleIds: ['art-ch-01', 'art-ch-02'],
  },
  {
    id: 'fig-an-duong-vuong',
    name: 'An Dương Vương',
    otherNames: ['Thục Phán'],
    lifespan: 'Khoảng thế kỷ III – đầu thế kỷ II TCN (niên đại còn tranh luận)',
    role: 'Người sáng lập nước Âu Lạc và chủ nhân kinh đô Thành Cổ Loa',
    periodId: 'ch-02',
    dynastyName: 'Nhà Thục – Nước Âu Lạc',
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    summary:
      'Thủ lĩnh người Âu Việt hợp nhất với cộng đồng Lạc Việt để lập ra nước Âu Lạc, chuyển trung tâm quyền lực từ vùng trung du xuống đồng bằng và xây dựng tòa thành Cổ Loa kiên cố.',
    biography:
      'Theo các nguồn sử liệu cổ kết hợp với kết quả khai quật khảo cổ tại Cổ Loa (Đông Anh, Hà Nội), Thục Phán – An Dương Vương đại diện cho bước ngoặt hợp nhất hai khối cư dân gần gũi về văn hóa là Âu Việt và Lạc Việt trước áp lực bành trướng từ phương Bắc vào cuối thế kỷ III TCN (gắn với cuộc kháng chiến chống quân Tần). Sau khi lập nước Âu Lạc, ông cho định đô tại Cổ Loa – vị trí chiến lược án ngữ trục giao thông thủy bộ vùng đỉnh tam giác châu sông Hồng. Dưới thời An Dương Vương, quy mô tổ chức nhà nước sơ khai, kỹ thuật đắp thành lũy bằng đất nện và công nghệ đúc vũ khí đồng (như hàng vạn mũi tên đồng phát hiện tại Cầu Vực) đạt trình độ cao vượt trội. Tuy nhiên, cuộc đời ông cũng bị bao phủ bởi lớp truyền thuyết dày đặc về Rùa Vàng (Kim Quy), nỏ thần và bi kịch Mỵ Châu – Trọng Thủy khi nước Âu Lạc rơi vào tay Triệu Đà.',
    keyContributions: [
      'Thống nhất lực lượng Âu Việt và Lạc Việt, thiết lập nhà nước Âu Lạc với thiết chế quân sự – hành chính chặt chẽ hơn thời Văn Lang.',
      'Tổ chức xây dựng Thành Cổ Loa với cấu trúc thành lũy kết hợp hào nước nhiều vòng quy mô lớn nhất khu vực Đông Nam Á đương thời.',
      'Đẩy mạnh kỹ thuật chế tác vũ khí đồng thau và tổ chức phòng thủ trước nguy cơ xâm lược từ phương Bắc.',
    ],
    historiographyNote:
      'Sự tồn tại của trung tâm quyền lực Cổ Loa là dữ kiện khảo cổ vững chắc, song nguồn gốc chính xác của Thục Phán (thủ lĩnh Âu Việt miền núi phía Bắc hay liên hệ với đất Thục cũ ở Tứ Xuyên) và niên đại lên ngôi (257 TCN hay muộn hơn khoảng 208 TCN) vẫn là đề tài tranh luận học thuật đang tiếp diễn.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-nxukhxh-vanlang', 'src-baotang-lsqg'],
    relatedArticleIds: ['art-ch-02', 'art-ch-03'],
  },
  {
    id: 'fig-hai-ba-trung',
    name: 'Hai Bà Trưng',
    otherNames: ['Trưng Trắc và Trưng Nhị', 'Trưng Vương'],
    lifespan: 'Đầu thế kỷ I – năm 43',
    role: 'Lãnh tụ cuộc khởi nghĩa toàn dân đầu tiên chống ách đô hộ nhà Đông Hán',
    periodId: 'ch-03',
    dynastyName: 'Chính quyền Trưng Vương (40–43)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Hai nữ anh hùng xuất thân từ dòng dõi Lạc tướng vùng Mê Linh, phát động cuộc khởi nghĩa năm 40 lật đổ bộ máy cai trị của thái thú Tô Định và dựng chính quyền tự chủ trong ba năm.',
    biography:
      'Trưng Trắc và Trưng Nhị là con gái Lạc tướng huyện Mê Linh (vùng Hà Nội – Vĩnh Phúc ngày nay), lớn lên trong bối cảnh chính quyền nhà Đông Hán đẩy mạnh chính sách đồng hóa, thu hẹp quyền tự trị của tầng lớp Lạc tướng bản địa và bóc lột nặng nề qua thuế khóa, cống nạp. Mùa xuân năm 40 (tháng 2 âm lịch), trước việc thái thú Giao Chỉ là Tô Định sát hại Thi Sách (chồng bà Trưng Trắc) cùng sự phẫn uất tích tụ của dân chúng, Hai Bà Trưng phất cờ khởi nghĩa tại cửa sông Hát (Hát Môn). Cuộc nổi dậy nhanh chóng nhận được sự hưởng ứng của 65 thành trì thuộc các quận Giao Chỉ, Cửu Chân, Nhật Nam và Hợp Phố. Trưng Trắc lên ngôi xưng Vương, đóng đô ở Mê Linh, miễn thuế hai năm để khoan thư sức dân. Năm 42–43, nhà Đông Hán cử danh tướng Mã Viện đem đại quân sang đàn áp; Hai Bà Trưng chiến đấu kiên cường tại Lãng Bạc, Cổ Loa, Cấm Khê rồi hy sinh anh dũng.',
    keyContributions: [
      'Lãnh đạo cuộc khởi nghĩa vũ trang quy mô rộng lớn đầu tiên của người Việt trong thời Bắc thuộc, làm rung chuyển chính quyền đô hộ nhà Hán ở phương Nam.',
      'Khẳng định vai trò lịch sử nổi bật và vị thế xã hội của phụ nữ Việt Nam trong cấu trúc văn hóa bản địa.',
      'Để lại di sản tinh thần bất khuất, buộc nhà Hán sau năm 43 phải thay đổi căn bản phương thức cai trị từ gián tiếp qua Lạc tướng sang trực trị.',
    ],
    historiographyNote:
      'Cả sử liệu Trung Hoa cổ đại (Hậu Hán thư) lẫn quốc sử Việt Nam đều ghi nhận sự kiện khởi nghĩa năm 40–43 và cuộc viễn chinh của Mã Viện. Một số chi tiết về thần tích các nữ tướng dưới trướng Hai Bà được lưu giữ qua truyền thuyết địa phương và văn bia thời sau, cần phân biệt với phần chính sử.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    relatedArticleIds: ['art-ch-03'],
  },
  {
    id: 'fig-ba-trieu',
    name: 'Bà Triệu',
    otherNames: ['Triệu Thị Trinh', 'Triệu Ẩu', 'Nhụy Kiều Tướng quân'],
    lifespan: 'Khoảng năm 226 – 248',
    role: 'Lãnh tụ cuộc khởi nghĩa chống ách đô hộ nhà Đông Ngô tại quận Cửu Chân',
    periodId: 'ch-03',
    dynastyName: 'Thời Bắc thuộc lần thứ hai (nhà Đông Ngô)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nữ thủ lĩnh khởi nghĩa năm 248 ở vùng Cửu Chân (Thanh Hóa ngày nay), người trở thành biểu tượng cho khát vọng độc lập và khí phách phản kháng của cư dân Giao Châu thế kỷ III.',
    biography:
      'Trong thời kỳ Tam Quốc, nhà Đông Ngô siết chặt khai thác nhân lực, cống phẩm quý hiếm và áp đặt luật lệ hà khắc lên Giao Châu. Năm 248, từ căn cứ vùng núi Nưa (Triệu Sơn, Thanh Hóa), bà Triệu cùng anh trai là Triệu Quốc Đạt tập hợp nghĩa quân nổi dậy đánh phá các thành ấp của quân Ngô tại Cửu Chân, sau đó lan rộng làm chấn động toàn bộ Giao Châu. Triều đình Đông Ngô phải điều Lục Dận làm Thứ sử Giao Châu đem 8.000 quân sang vừa đàn áp vừa mua chuộc, chia rẽ các hào trưởng địa phương. Sau nhiều tháng chiến đấu quyết liệt quanh vùng Bồ Điền (Hậu Lộc, Thanh Hóa), cuộc khởi nghĩa thất bại và Bà Triệu hy sinh trên núi Tùng.',
    keyContributions: [
      'Duy trì ngọn lửa đấu tranh giành độc lập trong giai đoạn nhà Ngô gia tăng chính sách cai trị tàn bạo tại Giao Châu.',
      'Khẳng định sức sống bền bỉ của truyền thống kháng cự tại khu vực Cửu Chân – vùng đệm chiến lược phía nam đồng bằng Bắc Bộ.',
    ],
    historiographyNote:
      'Chính sử Trung Hoa (Tam quốc chí) ghi nhận cuộc nổi dậy lớn ở Giao Chỉ – Cửu Chân năm 248 do Lục Dận đàn áp; các chi tiết về tên gọi Triệu Thị Trinh, câu nói "cưỡi cơn gió mạnh, đạp luồng sóng dữ" và hình tượng mặc áo giáp vàng cưỡi voi xuất hiện chủ yếu trong Việt sử tiêu án, thần tích và truyền thuyết dân gian thời sau.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    relatedArticleIds: ['art-ch-03'],
  },
  {
    id: 'fig-ly-bi',
    name: 'Lý Bí',
    otherNames: ['Lý Bôn', 'Lý Nam Đế'],
    lifespan: '503 – 548',
    role: 'Lãnh tụ khởi nghĩa chống nhà Lương và vị Hoàng đế đầu tiên lập nước Vạn Xuân',
    periodId: 'ch-03',
    dynastyName: 'Nhà Tiền Lý – Nước Vạn Xuân (544–602)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Hào trưởng vùng Thái Bình (Long Hưng) lãnh đạo khởi nghĩa năm 542 đánh đuổi Thứ sử Tiêu Tư nhà Lương, xưng Nam Việt Đế năm 544, đặt quốc hiệu Vạn Xuân và niên hiệu Thiên Đức.',
    biography:
      'Xuất thân từ một gia tộc hào trưởng bản địa gốc Hán đã Việt hóa sâu sắc nhiều đời ở vùng Giao Châu, Lý Bí từng giữ chức Giám quân ở Đức Châu nhưng bất mãn trước chính sách cai trị tham tàn và phân biệt đối xử sĩ tộc bản địa của nhà Lương. Đầu năm 542, ông liên kết với các thủ lĩnh địa phương như Triệu Túc, Phạm Tu, Tinh Thiều nổi dậy chiếm thành Long Biên, đánh tan hai đợt phản công của quân Lương năm 542–543 và bảo vệ biên giới phía nam trước quân Lâm Ấp. Tháng Giêng năm Giáp Tý (544), Lý Bí lên ngôi Hoàng đế, đặt quốc hiệu là Vạn Xuân, niên hiệu Thiên Đức, dựng điện Vạn Thọ và chùa Khai Quốc (tiền thân chùa Trấn Quốc ngày nay), thiết lập triều đình gồm hai ban văn – võ. Năm 545, nhà Lương cử Trần Bá Tiên đem đại quân sang xâm lược; Lý Bí lui về giữ hồ Điển Triệt rồi trao binh quyền cho Triệu Quang Phục trước khi mất năm 548.',
    keyContributions: [
      'Lần đầu tiên trong lịch sử Việt Nam khẳng định danh vị Hoàng đế ngang hàng với phương Bắc, đặt quốc hiệu riêng (Vạn Xuân) và niên hiệu riêng (Thiên Đức).',
      'Xây dựng mô hình chính quyền tự chủ tồn tại gần sáu thập kỷ (qua Lý Nam Đế, Triệu Việt Vương và Hậu Lý Nam Đế Lý Phật Tử).',
      'Thúc đẩy ý thức quốc gia độc lập có thiết chế triều đình và bản sắc văn hóa – Phật giáo rõ nét.',
    ],
    historiographyNote:
      'Sử liệu về nhà Tiền Lý tương đối nhất quán giữa Đại Việt sử ký toàn thư và Lương thư, Trần thư; một số tranh luận tập trung vào quê quán chính xác của Lý Bí (Thái Bình hay vùng Thái Nguyên – Vĩnh Phúc cổ thuộc châu Long Hưng) và quá trình chuyển giao quyền lực giữa Triệu Quang Phục với Lý Phật Tử.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch-03'],
  },
  {
    id: 'fig-khuc-thua-du',
    name: 'Khúc Thừa Dụ',
    otherNames: ['Khúc Tiên Chủ'],
    lifespan: '830 – 907',
    role: 'Người mở đầu thời kỳ tự chủ của người Việt đầu thế kỷ X',
    periodId: 'ch-03',
    dynastyName: 'Chính quyền họ Khúc (905–930)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Hào trưởng có uy tín lớn ở Hồng Châu (Ninh Giang, Hải Dương), tận dụng sự suy tàn của nhà Đường năm 905 để tiến vào thành Đại La, tự xưng Tiết độ sứ và đặt nền móng cho nền độc lập hoàn toàn.',
    biography:
      'Cuối thế kỷ IX – đầu thế kỷ X, nhà Đường rơi vào tình trạng tan rã nghiêm trọng vì nạn phiên trấn và khởi nghĩa nông dân. Khi Tiết độ sứ Tĩnh Hải quân là Độc Cô Tổn bị giáng chức năm 905, Khúc Thừa Dụ — một hào trưởng nổi tiếng khoan hòa, được dân chúng kính phục — đã kịp thời nắm thời cơ đem lực lượng vào tiếp quản phủ thành Đại La (Hà Nội ngày nay), tự xưng Tiết độ sứ Tĩnh Hải quân và khéo léo yêu cầu triều Đường công nhận danh nghĩa năm 906. Đường lối "ngoài nhận sắc phong, trong thực thi tự chủ" của ông giúp tránh được một cuộc chiến tranh tàn phá sớm khi thực lực bản địa đang trong giai đoạn định hình. Sau khi ông mất năm 907, con trai là Khúc Hạo kế nghiệp và tiến hành cuộc cải cách hành chính – thuế khóa sâu rộng theo phương châm "chính sự cốt chuộng khoan dung, giản dị, nhân dân đều được yên vui".',
    keyContributions: [
      'Chấm dứt thực chất quyền cai trị trực tiếp của các quan lại phương Bắc tại Tĩnh Hải quân từ năm 905.',
      'Khởi xướng đường lối ngoại giao mềm dẻo nhưng kiên định thực quyền tự chủ.',
      'Đặt tiền đề chính trị – hành chính trực tiếp cho các thế hệ tiếp nối là Dương Đình Nghệ và Ngô Quyền.',
    ],
    historiographyNote:
      'Giới sử học hiện đại đánh giá cao vai trò "mở khóa tự chủ" của họ Khúc (905–930), xem đây là giai đoạn bản lề kết thúc thực chất ách đô hộ nhà Đường trước khi Ngô Quyền xác lập nền độc lập hoàn toàn về quân sự và chính trị năm 938–939.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    relatedArticleIds: ['art-ch-03', 'art-ch-04'],
  },
  {
    id: 'fig-ngo-quyen',
    name: 'Ngô Quyền',
    otherNames: ['Tiền Ngô Vương'],
    lifespan: '898 – 944',
    role: 'Người chỉ huy Chiến thắng Bạch Đằng năm 938 và sáng lập nhà Ngô',
    periodId: 'ch-03',
    dynastyName: 'Nhà Ngô (939–965)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Danh tướng người Đường Lâm, lãnh đạo nhân dân đánh tan thủy quân Nam Hán trên sông Bạch Đằng năm 938, chấm dứt hơn một nghìn năm Bắc thuộc và mở ra kỷ nguyên độc lập lâu dài của quốc gia Việt Nam.',
    biography:
      'Ngô Quyền quê ở Đường Lâm (Sơn Tây, Hà Nội ngày nay), xuất thân từ dòng họ quý tộc địa phương, là bộ tướng tin cậy và con rể của Tiết độ sứ Dương Đình Nghệ, được giao trấn giữ đất Ái Châu (Thanh Hóa). Năm 937, nha tướng Kiều Công Tiễn sát hại Dương Đình Nghệ để cướp quyền và cầu cứu nhà Nam Hán ở Quảng Châu. Năm 938, Ngô Quyền kéo quân từ Ái Châu ra Bắc diệt trừ Kiều Công Tiễn, đồng thời chủ động bố trí trận địa cọc gỗ bịt sắt lợi dụng quy luật thủy triều ở cửa sông Bạch Đằng để đón đánh hạm đội Nam Hán do hoàng tử Lưu Hoằng Tháo chỉ huy. Trận quyết chiến cuối năm 938 tiêu diệt phần lớn thủy quân xâm lược, giết chết Lưu Hoằng Tháo và buộc vua Nam Hán Lưu Cung phải bỏ mộng thôn tính. Mùa xuân năm 939, Ngô Quyền bỏ chức Tiết độ sứ, xưng Vương, đóng đô ở Cổ Loa, định đặt trăm quan và nghi lễ triều đình.',
    keyContributions: [
      'Tổ chức và chỉ huy trận thủy chiến Bạch Đằng năm 938, nghệ thuật quân sự mẫu mực về tận dụng địa hình, thủy triều và yếu tố bất ngờ.',
      'Chấm dứt hoàn toàn thời kỳ Bắc thuộc kéo dài hơn một thiên niên kỷ, khôi phục chủ quyền quốc gia lâu dài.',
      'Chọn Cổ Loa làm kinh đô năm 939 như một tuyên ngôn chính trị về sự kế thừa mạch lịch sử từ thời Âu Lạc.',
    ],
    historiographyNote:
      'Đại Việt sử ký toàn thư xếp nhà Ngô ở cuối Ngoại kỷ nhưng Ngô Sĩ Liên vẫn tôn xưng Ngô Quyền là "vị tổ trung hưng" có công tái tạo chính thống dân tộc. Thời gian trị vì ngắn ngủi (939–944) khiến thiết chế trung ương nhà Ngô chưa kịp củng cố vững chắc, dẫn tới biến cố Dương Tam Kha và Loạn 12 sứ quân sau đó.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch-03', 'art-ch-04'],
  },
  {
    id: 'fig-dinh-bo-linh',
    name: 'Đinh Bộ Lĩnh',
    otherNames: ['Đinh Tiên Hoàng', 'Vạn Thắng Vương'],
    lifespan: '924 – 979',
    role: 'Người dẹp Loạn 12 sứ quân, thống nhất đất nước và sáng lập nước Đại Cồ Việt',
    periodId: 'ch-04',
    dynastyName: 'Nhà Đinh (968–980)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Người có công chấm dứt cục diện cát cứ của 12 sứ quân, lên ngôi Hoàng đế năm 968, đặt quốc hiệu Đại Cồ Việt, định đô tại Hoa Lư và xác lập nền quân chủ tập quyền đầu tiên thời độc lập.',
    biography:
      'Đinh Bộ Lĩnh quê ở động Hoa Lư (Ninh Bình ngày nay), con trai Thứ sử Hoan Châu Đinh Công Trứ. Sau khi nhà Ngô suy yếu và tan rã thành 12 thế lực quân phiệt địa phương (Loạn 12 sứ quân), Đinh Bộ Lĩnh xây dựng lực lượng từ vùng thung lũng đá vôi Hoa Lư, liên kết khôn khéo với sứ quân Trần Lãm ở Bố Hải Khẩu rồi từng bước dùng cả quân sự lẫn thu phục chính trị để thống nhất toàn cõi vào năm 967–968. Năm 968, ông lên ngôi Hoàng đế (Đại Thắng Minh Hoàng đế), đặt quốc hiệu Đại Cồ Việt, năm 970 đặt niên hiệu Thái Bình và cho đúc tiền đồng Thái Bình hưng bảo — đồng tiền riêng đầu tiên của nhà nước Việt Nam độc lập. Ông tổ chức quân đội quy mô lớn (10 đạo quân), thiết lập phẩm trật văn võ, ban hành hình luật nghiêm khắc để răn đe cát cứ và mở quan hệ bang giao hòa hiếu với nhà Tống nhằm giữ yên biên giới phía Bắc.',
    keyContributions: [
      'Chấm dứt hoàn toàn tình trạng phân liệt của 12 sứ quân, bảo vệ thành quả thống nhất quốc gia trước nguy cơ nhà Tống thừa cơ xâm lược.',
      'Xây dựng mô hình nhà nước quân chủ độc lập đầu tiên mang danh vị Hoàng đế, có quốc hiệu (Đại Cồ Việt), niên hiệu (Thái Bình) và tiền tệ riêng.',
      'Khởi đầu truyền thống cân bằng quyền lực giữa phòng thủ quân sự (kinh đô Hoa Lư hiểm trở) và ngoại giao khéo léo với triều đình phương Bắc.',
    ],
    historiographyNote:
      'Một số câu chuyện thời thơ ấu (như cờ lau tập trận) mang đậm màu sắc truyền thuyết dân gian được chép lại trong sử cũ; phần sự nghiệp dẹp loạn, lập quốc Đại Cồ Việt và bị sát hại năm 979 cùng con trưởng Đinh Liễn được ghi nhận rõ trong Đại Việt sử ký toàn thư và Tống sử.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    relatedArticleIds: ['art-ch-04', 'art-ch-05'],
  },
  {
    id: 'fig-le-hoan',
    name: 'Lê Hoàn',
    otherNames: ['Lê Đại Hành'],
    lifespan: '941 – 1005',
    role: 'Hoàng đế sáng lập nhà Tiền Lê và thống soái cuộc kháng chiến chống Tống năm 981',
    periodId: 'ch-04',
    dynastyName: 'Nhà Tiền Lê (980–1009)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Thập đạo Tướng quân triều Đinh được tôn lên ngôi năm 980 trước họa xâm lăng của nhà Tống, trực tiếp chỉ huy đánh tan quân xâm lược năm 981 và củng cố nền tảng kinh tế, giao thông của Đại Cồ Việt.',
    biography:
      'Lê Hoàn từng giữ chức Thập đạo Tướng quân — chức vụ quân sự cao nhất của nhà Đinh. Cuối năm 979, Đinh Tiên Hoàng và Nam Việt Vương Đinh Liễn bị sát hại, vua nhỏ Đinh Toàn mới 6 tuổi lên ngôi khiến nội bộ triều đình rơi vào khủng hoảng, đúng lúc nhà Tống điều đại quân do Hầu Nhân Bảo chỉ huy chuẩn bị tiến đánh Đại Cồ Việt. Trước tình thế ngàn cân treo sợi tóc, các tướng lĩnh đồng lòng suy tôn Lê Hoàn và Thái hậu Dương Vân Nga đã trao áo long bào, nhường ngôi cho ông vào năm 980. Ngay mùa xuân năm 981, Lê Hoàn đích thân chỉ huy quân dân Đại Cồ Việt đánh bại cả hai mũi thủy – bộ của quân Tống trên sông Bạch Đằng và vùng Chi Lăng, giết chết Hầu Nhân Bảo. Sau chiến thắng, ông khéo léo gửi sứ thần sang nhà Tống giảng hòa để giữ ổn định lâu dài, mở mang nông nghiệp (lễ cày tịch điền đầu tiên năm 987), đào sông đào kênh (sông Nhà Lê), mở rộng quản lý xuống vùng Thanh – Nghệ và củng cố biên giới phía Nam.',
    keyContributions: [
      'Đánh bại cuộc xâm lược quy mô lớn đầu tiên của triều Tống năm 981, bảo vệ vững chắc nền độc lập non trẻ của Đại Cồ Việt.',
      'Chủ động thực thi chính sách kinh tế – hạ tầng (đào kênh, đắp đường, khuyến nông, đúc tiền Thiên Phúc trấn bảo) và cải cách hành chính chia nước thành các lộ, phủ, châu.',
      'Định hình nguyên tắc ngoại giao khôn khéo "trong xưng Đế, ngoài nhận phong Vương" duy trì hòa bình với Trung Hoa.',
    ],
    historiographyNote:
      'Sử thần Nho giáo thời Lê sơ (như Ngô Sĩ Liên) từng phê phán gay gắt việc Lê Hoàn nhận ngôi nhà Đinh và lập Dương Vân Nga làm Hoàng hậu theo chuẩn mực đạo đức "tôi không được thay vua". Tuy nhiên, sử học hiện đại nhìn nhận cuộc chuyển giao năm 980 là quyết định sinh tử đặt lợi ích tồn vong của quốc gia lên trên lợi ích dòng tộc.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch-04', 'art-ch-05'],
  },
  {
    id: 'fig-ly-cong-uan',
    name: 'Lý Công Uẩn',
    otherNames: ['Lý Thái Tổ'],
    lifespan: '974 – 1028',
    role: 'Hoàng đế sáng lập vương triều Lý và người ban Chiếu dời đô về Thăng Long (1010)',
    periodId: 'ch-05',
    dynastyName: 'Nhà Lý (1009–1225)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Vị quân vương mở đầu triều đại thịnh trị kéo dài hơn hai thế kỷ, thực hiện quyết sách tầm vóc thiên niên kỷ khi dời kinh đô từ vùng núi Hoa Lư ra trung tâm đồng bằng Đại La – Thăng Long năm 1010.',
    biography:
      'Lý Công Uẩn quê ở châu Cổ Pháp (Từ Sơn, Bắc Ninh), được nuôi dạy trong môi trường chùa chiền dưới sự dìu dắt của các cao tăng như Thiền sư Lý Khánh Văn và Vạn Hạnh, rồi trở thành Điện tiền Chỉ huy sứ triều Tiền Lê. Khi Lê Long Đĩnh qua đời năm 1009, được sự ủng hộ rộng rãi của triều thần (tiêu biểu là Đào Cam Mộc) và giới tăng lữ Phật giáo, ông lên ngôi Hoàng đế, sáng lập vương triều Lý. Ngay năm sau (1010), nhận thấy Hoa Lư chật hẹp chỉ phù hợp phòng thủ buổi đầu mà không đủ tầm làm trung tâm phát triển lâu dài, Lý Thái Tổ ban Chiếu dời đô (Thiên đô chiếu), chuyển kinh đô về thành Đại La và đổi tên thành Thăng Long. Dưới triều ông, hệ thống hành chính 24 lộ, chính sách thuế khóa minh bạch, đời sống Phật giáo gắn với tinh thần nhập thế và các quy chuẩn quản trị quốc gia được đặt nền móng vững chắc.',
    keyContributions: [
      'Ban Chiếu dời đô năm 1010, xác lập Thăng Long làm trung tâm chính trị – kinh tế – văn hóa bền vững của Việt Nam suốt hơn một thiên niên kỷ.',
      'Chuyển đổi nhà nước từ mô hình quân sự phòng thủ sang nhà nước văn trị – quân trị hài hòa, nhân bản và ổn định lâu dài.',
      'Khởi đầu kỷ nguyên văn minh Đại Việt rực rỡ với sự kết hợp giữa Phật giáo nhập thế, Nho học sơ khởi và truyền thống văn hóa bản địa.',
    ],
    historiographyNote:
      'Chiếu dời đô (1010) được chép nguyên văn trong Đại Việt sử ký toàn thư và được giới sử học đánh giá là một trong những văn kiện địa – chính trị có tầm nhìn xa nhất thời trung đại Việt Nam.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    relatedArticleIds: ['art-ch-04', 'art-ch-05'],
  },
  {
    id: 'fig-ly-thuong-kiet',
    name: 'Lý Thường Kiệt',
    otherNames: ['Ngô Tuấn (tên gốc theo nhiều nghiên cứu)', 'Thái úy Lý Thường Kiệt'],
    lifespan: '1019 – 1105',
    role: 'Thái úy, nhà quân sự và chính trị kiệt xuất thời Lý, tổng chỉ huy kháng chiến chống Tống (1075–1077)',
    periodId: 'ch-05',
    dynastyName: 'Nhà Lý (1009–1225)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Vị danh tướng đề ra chiến lược "ngồi yên đợi giặc không bằng đem quân đánh trước để chặn mũi nhọn của giặc", chỉ huy thắng lợi cuộc kháng chiến chống Tống 1075–1077 trên phòng tuyến sông Như Nguyệt.',
    biography:
      'Lý Thường Kiệt phò tá ba đời vua Lý (Thái Tông, Thánh Tông, Nhân Tông), giữ vai trò trụ cột quân sự – chính trị suốt nửa sau thế kỷ XI. Trước nguy cơ nhà Bắc Tống (dưới ảnh hưởng phái cải cách Vương An Thạch) ráo riết tích trữ lương thảo, xây dựng căn cứ ở Ung Châu, Khâm Châu, Liêm Châu để chuẩn bị xâm lược Đại Việt, mùa đông năm 1075 Lý Thường Kiệt cùng Tông Đản chủ động thực hiện chiến dịch tập kích chiến lược "Tiên phát chế nhân", phá hủy hoàn toàn các kho tàng, hậu cứ của quân Tống rồi rút quân về nước chuẩn bị phòng thủ. Khi đại quân Tống do Quách Quỳ, Triệu Tiết tiến sang đầu năm 1077, Lý Thường Kiệt xây dựng phòng tuyến vững chắc dọc bờ nam sông Như Nguyệt (sông Cầu), đánh bại mọi nỗ lực vượt sông của địch, đồng thời chủ động đề nghị giảng hòa để kết thúc chiến tranh trong danh dự và bảo toàn sinh lực cho dân tộc.',
    keyContributions: [
      'Sáng tạo và thực thi thành công chiến lược phòng vệ chủ động ("Tiên phát chế nhân") kết hợp phòng tuyến chiến lược và ngoại giao kết thúc chiến tranh.',
      'Bảo vệ vững chắc chủ quyền Đại Việt trước đế chế Bắc Tống hùng mạnh, sau đó thương lượng thu hồi lại phần lớn vùng đất biên giới phía Bắc.',
      'Gắn liền với bài thơ thần "Nam quốc sơn hà" — biểu tượng cổ điển của ý thức chủ quyền quốc gia Đại Việt.',
    ],
    historiographyNote:
      'Nguồn gốc họ tên gốc (Ngô Tuấn được ban quốc tính họ Lý) dựa trên văn bia cổ và gia phả kết hợp chính sử; tác giả thực sự của bài thơ "Nam quốc sơn hà" vẫn có nhiều ý kiến thảo luận giữa việc Lý Thường Kiệt trực tiếp sáng tác hay sử dụng một tuyên ngôn tâm lý chiến đã lưu hành trong quân sĩ, nhưng vai trò biểu tượng chủ quyền của văn bản tại phòng tuyến Như Nguyệt năm 1077 được giới sử học thống nhất cao.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch-05'],
  },
  {
    id: 'fig-tran-quoc-tuan',
    name: 'Trần Quốc Tuấn',
    otherNames: ['Hưng Đạo Đại Vương', 'Trần Hưng Đạo'],
    lifespan: 'Khoảng 1228 – 1300',
    role: 'Quốc công Tiết chế thống lĩnh quân đội Đại Việt trong hai cuộc kháng chiến chống Nguyên – Mông (1285, 1287–1288)',
    periodId: 'ch-05',
    dynastyName: 'Nhà Trần (1226–1400)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nhà quân sự thiên tài, tác giả Hịch tướng sĩ và Binh thư yếu lược, người gác bỏ hiềm khích riêng trong hoàng tộc để lãnh đạo quân dân Đại Việt đánh bại đế chế Nguyên – Mông hùng mạnh bậc nhất thế giới thế kỷ XIII.',
    biography:
      'Trần Quốc Tuấn là con trai An Sinh Vương Trần Liễu. Bất chấp mối bất hòa sâu sắc giữa cha mình và Thái sư Trần Thủ Độ thời đầu nhà Trần, ông kiên quyết đặt đại nghĩa quốc gia lên trên tư thù dòng họ, chủ động hòa giải với Thượng tướng Trần Quang Khải để tạo nên khối đoàn kết vững chắc trong triều đình. Trước hai đợt xâm lược quy mô khổng lồ của quân Nguyên – Mông năm 1285 và 1287–1288, với trọng trách Quốc công Tiết chế, ông biên soạn Hịch tướng sĩ khơi dậy lòng yêu nước và kỷ luật quân đội, tổ chức rút lui chiến lược bảo toàn chủ lực ("vườn không nhà trống"), khoét sâu điểm yếu hậu cần của kỵ binh thảo nguyên, rồi tổ chức tổng phản công thần tốc tại Hàm Tử, Chương Dương, Tây Kết, Vạn Kiếp (1285) và đỉnh cao là trận Vân Đồn – Bạch Đằng (1288). Trước khi qua đời tại Vạn Kiếp năm 1300, ông để lại lời di huấn nổi tiếng cho vua Trần Anh Tông về kế giữ nước lâu dài: "khoan thư sức dân để làm kế sâu rễ bền gốc".',
    keyContributions: [
      'Hoàn thiện học thuyết chiến tranh nhân dân và nghệ thuật quân sự Đại Việt: lấy ít địch nhiều, lấy yếu chống mạnh, tránh thế mạnh ban đầu và đánh vào tử huyệt hậu cần của địch.',
      'Chỉ huy toàn thắng hai cuộc kháng chiến chống Nguyên – Mông năm 1285 và 1287–1288, tiêu biểu là chiến thắng Bạch Đằng 1288.',
      'Đặt nền móng tư tưởng chính trị – quốc phòng "khoan thư sức dân" như nguyên lý cốt lõi bảo vệ nền độc lập quốc gia.',
    ],
    historiographyNote:
      'Các văn kiện quân sự như Hịch tướng sĩ được lưu truyền rõ ràng trong chính sử; riêng văn bản Binh thư yếu lược và Vạn Kiếp tông bí truyền thư còn lưu hành hiện nay đã qua nhiều lần sao chép và bổ sung ở các thế kỷ sau, đòi hỏi khảo cứu văn bản học cẩn trọng khi trích dẫn chi tiết.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    relatedArticleIds: ['art-ch-05'],
  },
  {
    id: 'fig-tran-nhan-tong',
    name: 'Trần Nhân Tông',
    otherNames: ['Trần Khâm', 'Điều Ngự Giác Hoàng', 'Phật Hoàng Trần Nhân Tông'],
    lifespan: '1258 – 1308',
    role: 'Vị Hoàng đế lãnh đạo hai cuộc kháng chiến chống Nguyên – Mông (1285, 1288) và Sơ tổ Thiền phái Trúc Lâm Yên Tử',
    periodId: 'ch-05',
    dynastyName: 'Nhà Trần (1226–1400)',
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Vị minh quân kết hợp xuất sắc bản lĩnh lãnh đạo chính trị – quân sự với chiều sâu tư tưởng văn hóa, người triệu tập Hội nghị Diên Hồng, chiến thắng quân Nguyên và sáng lập dòng Thiền thuần Việt Trúc Lâm Yên Tử.',
    biography:
      'Trần Nhân Tông (tên húy Trần Khâm) lên ngôi năm 1278, cùng Thượng hoàng Trần Thánh Tông gánh vác vận mệnh Đại Việt trong thời khắc thử thách nghiệt ngã nhất trước cuộc xâm lược của đế chế Nguyên – Mông. Ông là trung tâm quy tụ ý chí thống nhất giữa triều đình và dân chúng qua Hội nghị Bình Than (1282) và Hội nghị Diên Hồng (1284), trực tiếp có mặt trên chiến trường gian khổ, thể hiện tầm vóc nhân ái khi ra lệnh đốt hòm biểu hàng để yên lòng người sau chiến thắng năm 1285. Sau khi đất nước thái bình và tái thiết, năm 1293 ông nhường ngôi cho con là Trần Anh Tông để làm Thái thượng hoàng, rồi năm 1299 xuất gia tu hành trên núi Yên Tử, hợp nhất các dòng thiền đương thời để sáng lập Thiền phái Trúc Lâm Yên Tử — biểu tượng cao nhất của tinh thần Phật giáo nhập thế, hòa quang đồng trần và tự chủ văn hóa của Đại Việt.',
    keyContributions: [
      'Lãnh đạo tối cao về chính trị và tinh thần trong hai cuộc kháng chiến chống Nguyên – Mông (1285, 1287–1288) cùng công cuộc tái thiết hậu chiến.',
      'Thực hiện đường lối ngoại giao hòa hiếu mềm dẻo với nhà Nguyên sau chiến thắng và mở rộng quan hệ hữu nghị với Champa.',
      'Sáng lập Thiền phái Trúc Lâm Yên Tử, định hình bản sắc tư tưởng – tâm linh độc lập của văn hóa Việt Nam thời trung đại.',
    ],
    historiographyNote:
      'Sự nghiệp chính trị của Trần Nhân Tông được ghi chép đầy đủ trong Đại Việt sử ký toàn thư; các tác phẩm thi văn và ngữ lục (như Cư trần lạc đạo phú viết bằng chữ Nôm) là tư liệu quý để nghiên cứu lịch sử tư tưởng và văn học Nôm thời Trần.',
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    relatedArticleIds: ['art-ch-05'],
  },
];

export const ANCIENT_EVENTS: EventRecord[] = [
  {
    id: 'evt-son-vi-hoa-binh-bac-son',
    title: 'Hệ thống văn hóa tiền sử Sơn Vi – Hòa Bình – Bắc Sơn',
    dateLabel: 'Khoảng 23.000 – 7.000 năm cách ngày nay',
    sortYear: -23000,
    periodId: 'ch-01',
    location: 'Trung du và miền núi Bắc Bộ, Bắc Trung Bộ (Phú Thọ, Hòa Bình, Lạng Sơn, Thanh Hóa…)',
    domains: ['Khảo cổ & Tiền sử', 'Kinh tế & Thương mại'],
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    summary:
      'Quá trình cư trú liên tục của người hiện đại (Homo sapiens) trên lãnh thổ Việt Nam từ hậu kỳ Đá cũ (Sơn Vi) sang Đá giữa và sơ kỳ Đá mới (Hòa Bình – Bắc Sơn), đánh dấu sự xuất hiện của kỹ thuật mài đá, đồ gốm sớm và mầm mống nông nghiệp nhiệt đới.',
    significance:
      'Khẳng định Việt Nam là một trong những cái nôi cư trú liên tục và sớm của loài người tại Đông Nam Á, tạo nền tảng nhân chủng và kỹ thuật cho các nền văn hóa kim khí về sau.',
    figureIds: [],
    sourceIds: ['src-khaoco-dongson', 'src-baotang-lsqg', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-01',
  },
  {
    id: 'evt-phung-nguyen-dong-son',
    title: 'Chuỗi văn hóa kim khí Phùng Nguyên – Đồng Đậu – Gò Mun – Đông Sơn',
    dateLabel: 'Khoảng thiên niên kỷ II TCN – thế kỷ I/II CN',
    sortYear: -2000,
    periodId: 'ch-01',
    location: 'Lưu vực sông Hồng, sông Mã, sông Cả (song song với Sa Huỳnh ở miền Trung và Đồng Nai ở miền Nam)',
    domains: ['Khảo cổ & Tiền sử', 'Văn hóa & Tôn giáo', 'Kinh tế & Thương mại'],
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    summary:
      'Tiến trình phát triển nội sinh liên tục từ sơ kỳ thời đại Đồng thau (Phùng Nguyên) đến đỉnh cao nghệ thuật luyện kim đồng và bước sang thời đại Sắt sớm (Đông Sơn), kết tinh tiêu biểu ở hệ thống trống đồng Ngọc Lũ, Hoàng Hạ và nền nông nghiệp lúa nước dùng lưỡi cày đồng.',
    significance:
      'Tạo ra cơ sở vật chất, thặng dư kinh tế và phân hóa xã hội trực tiếp dẫn đến sự ra đời của các thiết chế nhà nước sơ khai đầu tiên trên đất Việt.',
    figureIds: [],
    sourceIds: ['src-khaoco-dongson', 'src-baotang-lsqg', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-01',
  },
  {
    id: 'evt-nha-nuoc-van-lang',
    title: 'Sự hình thành nhà nước sơ khai Văn Lang và truyền thống Hùng Vương',
    dateLabel: 'Khoảng thế kỷ VII – III TCN (khảo cổ học) / Huyền sử chép sớm hơn',
    sortYear: -700,
    periodId: 'ch-02',
    location: 'Lưu vực sông Hồng – sông Mã (trung tâm truyền thống tại vùng Phong Châu, Phú Thọ)',
    domains: ['Chính trị & Nhà nước', 'Khảo cổ & Tiền sử', 'Văn hóa & Tôn giáo'],
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    summary:
      'Quá trình liên kết các công xã nông thôn và bộ lạc người Lạc Việt thành một cấu trúc chính trị sơ khai nhằm đáp ứng nhu cầu trị thủy sông Hồng, bảo vệ mùa màng và chống ngoại xâm, được lưu giữ trong ký ức dân tộc qua hình tượng các vua Hùng.',
    significance:
      'Đánh dấu bước chuyển bản lề từ xã hội tiền sử không có nhà nước sang buổi bình minh của nền văn minh và ý thức cộng đồng người Việt cổ.',
    figureIds: ['fig-hung-vuong'],
    sourceIds: ['src-nxukhxh-vanlang', 'src-khaoco-dongson', 'src-dvsktt', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-02',
  },
  {
    id: 'evt-thanh-co-loa-au-lac',
    title: 'Nước Âu Lạc và việc xây dựng Thành Cổ Loa',
    dateLabel: 'Khoảng cuối thế kỷ III – đầu thế kỷ II TCN',
    sortYear: -257,
    periodId: 'ch-02',
    location: 'Cổ Loa (Đông Anh, Hà Nội ngày nay) và vùng đồng bằng – trung du Bắc Bộ',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Khảo cổ & Tiền sử'],
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    summary:
      'Sự hợp nhất giữa khối cư dân Âu Việt và Lạc Việt dưới quyền Thục Phán – An Dương Vương, kéo theo việc di chuyển trung tâm chính trị xuống vùng đỉnh đồng bằng sông Hồng và xây dựng tòa thành đất quy mô lớn Cổ Loa cùng công xưởng đúc vũ khí đồng.',
    significance:
      'Cổ Loa là bằng chứng vật chất sống động nhất chứng minh sự tồn tại của một trung tâm quyền lực có khả năng huy động lao động xã hội lớn và tổ chức quốc phòng tập trung trước thời Bắc thuộc.',
    figureIds: ['fig-an-duong-vuong'],
    sourceIds: ['src-nxukhxh-vanlang', 'src-baotang-lsqg', 'src-dvsktt', 'src-kdvstgcm'],
    articleId: 'art-ch-02',
  },
  {
    id: 'evt-trieu-da-bac-thuoc',
    title: 'Triệu Đà thôn tính Âu Lạc và mở đầu thời kỳ Bắc thuộc',
    dateLabel: 'Khoảng năm 179 TCN (sáp nhập vào nhà Hán năm 111 TCN)',
    sortYear: -179,
    periodId: 'ch-03',
    location: 'Âu Lạc (Giao Chỉ – Cửu Chân) và nước Nam Việt (Phiên Ngung)',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'debate',
    verificationStatus: 'scholarly_debate',
    summary:
      'Sau khi lập nước Nam Việt ở Quảng Đông, Triệu Đà thôn tính Âu Lạc, chia đất thành hai quận Giao Chỉ và Cửu Chân nhưng vẫn duy trì quyền quản trị gián tiếp của các Lạc tướng bản địa. Đến năm 111 TCN, nhà Tây Hán tiêu diệt Nam Việt, đặt vùng đất người Việt trực tiếp dưới hệ thống quận huyện của đế chế Hán.',
    significance:
      'Khởi đầu hơn một thiên niên kỷ mất chủ quyền chính trị (Bắc thuộc), mở ra cuộc đấu tranh sinh tồn bền bỉ chống đồng hóa và giành lại độc lập.',
    figureIds: ['fig-an-duong-vuong'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    articleId: 'art-ch-03',
  },
  {
    id: 'evt-khoi-nghia-hai-ba-trung',
    title: 'Khởi nghĩa Hai Bà Trưng và chính quyền tự chủ Mê Linh',
    dateLabel: 'Năm 40 – 43',
    sortYear: 40,
    periodId: 'ch-03',
    location: 'Hát Môn, Mê Linh, Lãng Bạc, Cấm Khê và 65 thành trì vùng Giao Chỉ – Cửu Chân – Nhật Nam – Hợp Phố',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Cuộc tổng khởi nghĩa lớn đầu tiên chống ách đô hộ nhà Đông Hán do Trưng Trắc và Trưng Nhị lãnh đạo, giải phóng 65 thành trì và duy trì nền tự chủ trong ba năm trước khi bị đại quân Mã Viện đàn áp khốc liệt.',
    significance:
      'Khẳng định sức mạnh đoàn kết và ý chí bất khuất của cư dân bản địa, đồng thời đánh dấu bước ngoặt khi nhà Hán xóa bỏ chế độ Lạc tướng để chuyển sang cai trị trực tiếp sâu hơn xuống cấp huyện.',
    figureIds: ['fig-hai-ba-trung'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-03',
  },
  {
    id: 'evt-khoi-nghia-ba-trieu',
    title: 'Khởi nghĩa Bà Triệu chống nhà Đông Ngô',
    dateLabel: 'Năm 248',
    sortYear: 248,
    periodId: 'ch-03',
    location: 'Quận Cửu Chân (Núi Nưa, Bồ Điền, Thanh Hóa) và lan rộng khắp Giao Châu',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Phong trào khởi nghĩa vũ trang lớn ở Cửu Chân do nữ thủ lĩnh họ Triệu lãnh đạo làm rung chuyển chính quyền đô hộ nhà Đông Ngô suốt nhiều tháng trước khi bị Lục Dận đàn áp.',
    significance:
      'Chứng minh rằng sau hơn hai thế kỷ trực trị và đồng hóa của các triều đại Hán – Ngô, tinh thần phản kháng bản địa vẫn ăn sâu trong các tầng lớp nhân dân.',
    figureIds: ['fig-ba-trieu'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-03',
  },
  {
    id: 'evt-nha-nuoc-van-xuan',
    title: 'Khởi nghĩa Lý Bí và sự ra đời của Nhà nước Vạn Xuân',
    dateLabel: 'Năm 542 – 602 (lập quốc năm 544)',
    sortYear: 544,
    periodId: 'ch-03',
    location: 'Long Biên, cửa sông Tô Lịch, hồ Điển Triệt, đầm Dạ Trạch',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Văn hóa & Tôn giáo'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Lý Bí lãnh đạo hào trưởng và nhân dân Giao Châu đánh đuổi chính quyền nhà Lương, lên ngôi Lý Nam Đế năm 544, đặt quốc hiệu Vạn Xuân và niên hiệu Thiên Đức, duy trì nền độc lập gần 60 năm qua ba đời thủ lĩnh trước khi bị nhà Tùy chinh phục năm 602.',
    significance:
      'Lần đầu tiên xác lập mô hình nhà nước độc lập có danh hiệu Hoàng đế, quốc hiệu và niên hiệu riêng — một bước nhảy vọt về ý thức chủ quyền quốc gia.',
    figureIds: ['fig-ly-bi'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-03',
  },
  {
    id: 'evt-khuc-thua-du-905',
    title: 'Khúc Thừa Dụ giành quyền tự chủ tại Tĩnh Hải quân',
    dateLabel: 'Năm 905',
    sortYear: 905,
    periodId: 'ch-03',
    location: 'Thành Đại La (Hà Nội ngày nay) và toàn cõi Tĩnh Hải quân',
    domains: ['Chính trị & Nhà nước', 'Ngoại giao & Hội nhập', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Nhân lúc nhà Đường suy tàn, hào trưởng Khúc Thừa Dụ tiến vào thành Đại La tự xưng Tiết độ sứ, nắm thực quyền quản trị đất nước và mở đầu cho các cải cách khoan thư sức dân dưới thời Khúc Hạo.',
    significance:
      'Bước ngoặt chuyển từ trạng thái bị đô hộ sang thời kỳ tự chủ của người Việt, tạo bàn đạp chính trị và hành chính trực tiếp dẫn tới độc lập hoàn toàn năm 938.',
    figureIds: ['fig-khuc-thua-du'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-03',
  },
  {
    id: 'evt-chien-thang-bach-dang-938',
    title: 'Chiến thắng Bạch Đằng năm 938 và bước ngoặt độc lập dân tộc',
    dateLabel: 'Cuối năm 938 (xưng Vương đầu năm 939)',
    sortYear: 938,
    periodId: 'ch-03',
    location: 'Cửa sông Bạch Đằng (vùng Hải Phòng – Quảng Ninh ngày nay) và kinh đô Cổ Loa',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Ngô Quyền chỉ huy quân dân đánh tan đạo thủy quân xâm lược của nhà Nam Hán bằng trận địa cọc ngầm lợi dụng thủy triều trên sông Bạch Đằng, sau đó bỏ chức Tiết độ sứ và xưng Vương đóng đô ở Cổ Loa năm 939.',
    significance:
      'Chấm dứt vĩnh viễn hơn một nghìn năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ lâu dài và phục hưng nền văn minh Đại Việt.',
    figureIds: ['fig-ngo-quyen'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    articleId: 'art-ch-03',
  },
  {
    id: 'evt-loan-12-su-quan-nha-dinh',
    title: 'Dẹp Loạn 12 sứ quân và thành lập Nhà Đinh – Quốc hiệu Đại Cồ Việt',
    dateLabel: 'Năm 965 – 968',
    sortYear: 968,
    periodId: 'ch-04',
    location: 'Hoa Lư (Ninh Bình) và toàn vùng đồng bằng, trung du Bắc Bộ',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Kinh tế & Thương mại'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sau khi nhà Ngô suy yếu dẫn đến tình trạng phân liệt của 12 thế lực cát cứ địa phương, Đinh Bộ Lĩnh lần lượt thu phục và đánh dẹp các sứ quân, lên ngôi Hoàng đế năm 968, đặt quốc hiệu Đại Cồ Việt và dựng kinh đô Hoa Lư.',
    significance:
      'Chấm dứt nguy cơ tan rã nội bộ, xác lập nhà nước quân chủ tập quyền thống nhất đầu tiên thời độc lập với đầy đủ biểu trưng chủ quyền (Hoàng đế, quốc hiệu, niên hiệu, tiền tệ).',
    figureIds: ['fig-dinh-bo-linh'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-04',
  },
  {
    id: 'evt-tien-le-chong-tong-981',
    title: 'Thành lập Nhà Tiền Lê và thắng lợi kháng chiến chống Tống lần thứ nhất',
    dateLabel: 'Năm 980 – 981',
    sortYear: 981,
    periodId: 'ch-04',
    location: 'Hoa Lư, sông Bạch Đằng, Lục Đầu Giang và vùng Chi Lăng (Lạng Sơn)',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Trước cuộc khủng hoảng cung đình nhà Đinh và nguy cơ xâm lược từ nhà Tống, Lê Hoàn được tôn lên ngôi Hoàng đế năm 980, kịp thời tổ chức đánh tan hai mũi tiến công thủy – bộ của quân Tống mùa xuân năm 981 rồi chủ động bang giao hòa hiếu.',
    significance:
      'Bảo vệ thành công nền độc lập non trẻ trước một triều đại trung ương tập quyền hùng mạnh của Trung Hoa, đồng thời củng cố bộ máy hành chính và hạ tầng giao thông quốc gia.',
    figureIds: ['fig-le-hoan'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-04',
  },
  {
    id: 'evt-chieu-doi-do-thang-long',
    title: 'Lý Công Uẩn ban Chiếu dời đô từ Hoa Lư về Thăng Long',
    dateLabel: 'Mùa thu năm 1010',
    sortYear: 1010,
    periodId: 'ch-05',
    location: 'Từ kinh đô Hoa Lư (Ninh Bình) về thành Đại La – Thăng Long (Hà Nội)',
    domains: ['Chính trị & Nhà nước', 'Kinh tế & Thương mại', 'Văn hóa & Tôn giáo'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Một năm sau khi sáng lập vương triều Lý, Lý Thái Tổ ban Thiên đô chiếu, phân tích lợi thế địa lý – chính trị – giao thương của vùng đất trung tâm đồng bằng sông Hồng để chuyển kinh đô từ Hoa Lư về Thăng Long.',
    significance:
      'Đánh dấu bước trưởng thành vượt bậc về thế và lực của quốc gia Đại Việt, chuyển từ tâm thế phòng thủ co cụm sang thế chủ động kiến thiết một trung tâm văn minh lâu dài.',
    figureIds: ['fig-ly-cong-uan'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    articleId: 'art-ch-05',
  },
  {
    id: 'evt-khang-chien-chong-tong-1075-1077',
    title: 'Cuộc kháng chiến chống Tống (1075–1077) và phòng tuyến sông Như Nguyệt',
    dateLabel: 'Năm 1075 – 1077',
    sortYear: 1075,
    periodId: 'ch-05',
    location: 'Ung Châu, Khâm Châu, Liêm Châu (1075–1076) và phòng tuyến sông Như Nguyệt (1077)',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Ngoại giao & Hội nhập', 'Chính trị & Nhà nước'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Dưới sự chỉ huy của Thái úy Lý Thường Kiệt, quân đội Đại Việt chủ động tập kích phá hủy các căn cứ hậu cần của nhà Tống cuối năm 1075, sau đó xây dựng phòng tuyến sông Như Nguyệt chặn đứng đại quân Quách Quỳ năm 1077 và kết thúc chiến tranh bằng giải pháp ngoại giao khôn khéo.',
    significance:
      'Khẳng định vị thế quốc gia độc lập ngang hàng của Đại Việt ở phương Nam, làm phá sản ý đồ thôn tính của triều Bắc Tống và để lại di sản tư tưởng quân sự sâu sắc.',
    figureIds: ['fig-ly-thuong-kiet'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-05',
  },
  {
    id: 'evt-hoi-nghi-binh-than-dien-hong',
    title: 'Hội nghị Bình Than (1282) và Hội nghị Diên Hồng (1284)',
    dateLabel: 'Tháng 10/1282 và cuối năm 1284',
    sortYear: 1284,
    periodId: 'ch-05',
    location: 'Bến Bình Than (Hải Dương – Bắc Ninh) và điện Diên Hồng, kinh đô Thăng Long',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Trước nguy cơ xâm lược quy mô lớn lần thứ hai của đế chế Nguyên – Mông, triều đình nhà Trần tổ chức Hội nghị vương hầu bá quan ở Bình Than để hoạch định chiến lược quân sự và triệu tập các phụ lão đại diện nhân dân cả nước về điện Diên Hồng bàn kế đánh hay hòa, tạo nên sự đồng thuận "quyết chiến" tuyệt đối.',
    significance:
      'Biểu tượng kinh điển của tính gắn kết giữa triều đình và nhân dân Đại Việt thời Trần ("vua tôi đồng lòng, anh em hòa mục, cả nước góp sức"), chuyển hóa thành sức mạnh vật chất trên chiến trường.',
    figureIds: ['fig-tran-nhan-tong', 'fig-tran-quoc-tuan'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn'],
    articleId: 'art-ch-05',
  },
  {
    id: 'evt-chien-thang-bach-dang-1288',
    title: 'Chiến thắng Bạch Đằng năm 1288 — Kết thúc ba lần kháng chiến chống Nguyên – Mông',
    dateLabel: 'Ngày 9/4/1288 (tháng 3 năm Mậu Tý)',
    sortYear: 1288,
    periodId: 'ch-05',
    location: 'Sông Bạch Đằng (Hải Phòng – Quảng Ninh) nối tiếp thắng lợi thủy chiến Vân Đồn',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    summary:
      'Sau khi Trần Khánh Dư tiêu diệt đoàn thuyền lương Trương Văn Hổ tại Vân Đồn làm suy sụp hậu cần quân Nguyên, Trần Quốc Tuấn bố trí trận địa cọc ngầm quy mô lớn trên sông Bạch Đằng, đánh tan và bắt sống toàn bộ thủy quân của Ô Mã Nhi, Phàn Tiếp khi địch rút chạy ra biển.',
    significance:
      'Khép lại thắng lợi cả ba cuộc kháng chiến chống đế chế Nguyên – Mông (1258, 1285, 1287–1288), bảo vệ vững chắc nền văn minh Đại Việt và chặn đứng đà bành trướng của đế chế Mông Cổ xuống Đông Nam Á lục địa.',
    figureIds: ['fig-tran-quoc-tuan', 'fig-tran-nhan-tong'],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg'],
    articleId: 'art-ch-05',
  },
];

export const ANCIENT_ARTICLES: ArticleRecord[] = [
  {
    id: 'art-ch-01',
    slug: 'van-hoa-dong-son-va-tien-su-viet-nam',
    periodId: 'ch-01',
    title: 'Tiền sử và Sơ sử Việt Nam: Từ Văn hóa Sơn Vi – Hòa Bình đến Đỉnh cao Đông Sơn',
    subtitle:
      'Hành trình hàng vạn năm thích nghi với môi trường nhiệt đới ẩm, cuộc cách mạng nông nghiệp sớm và sự bùng nổ của kỹ nghệ luyện kim đồng – sắt tạo nền tảng cho nền văn minh Việt cổ',
    timeframe: 'Khoảng 23.000 năm TCN – Thế kỷ I/II CN',
    location: 'Lưu vực sông Hồng, sông Mã, sông Cả cùng không gian Sa Huỳnh (miền Trung) và Đồng Nai (miền Nam)',
    domains: ['Khảo cổ & Tiền sử', 'Kinh tế & Thương mại', 'Văn hóa & Tôn giáo'],
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    verificationNote:
      'Toàn bộ tri thức về giai đoạn Tiền sử và Sơ sử được phục dựng dựa trên địa tầng khảo cổ học, phương pháp định niên đại phóng xạ (C14/AMS), nhân chủng học cổ và cổ thực vật học; các mốc niên đại là khoảng ước lượng khoa học tiếp tục được hiệu chỉnh theo các đợt khai quật mới.',
    readingTimeMinutes: 15,
    wordCount: 3295,
    updatedAt: '2026-12-07',
    abstract:
      'Bài viết hệ thống hóa tiến trình lịch sử tiền sử và sơ sử trên lãnh thổ Việt Nam từ hậu kỳ Thời đại Đá cũ (Sơn Vi), qua bước chuyển Đá giữa – sơ kỳ Đá mới (Hòa Bình – Bắc Sơn), đến chuỗi phát triển nội sinh liên tục Phùng Nguyên – Đồng Đậu – Gò Mun – Đông Sơn. Đồng thời, bài phân tích mối tương tác đa trung tâm với văn hóa Sa Huỳnh và văn hóa Đồng Nai, làm rõ cách thức kỹ thuật luyện kim và nông nghiệp lúa nước tạo ra thặng dư xã hội dẫn tới sự ra đời của các nhà nước sơ khai.',
    archivalPlate: {
      catalogCode: 'VH-CH01-DS01',
      title: 'Hoa văn mặt Trống đồng Đông Sơn (nhóm Ngọc Lũ – Hoàng Hạ)',
      eraLabel: 'Văn hóa Đông Sơn · Khoảng thế kỷ VII – I TCN',
      locationLabel: 'Lưu vực sông Hồng – sông Mã · Lưu giữ tại Bảo tàng Lịch sử Quốc gia',
      caption:
        'Bố cục đồng tâm gồm ngôi sao nhiều cánh ở trung tâm và các vành họa tiết chim Lạc, nhà sàn, thuyền chiến, nghi lễ giã gạo — tư liệu vật chất trực tiếp phản ánh thế giới quan và cấu trúc xã hội của cư dân Việt cổ.',
      attributionNote:
        'Bản trình bày thư mục học thuật dựa trên hồ sơ phân loại hiện vật của Bảo tàng Lịch sử Quốc gia Việt Nam và Viện Khảo cổ học.',
      motif: 'bronze-drum',
    },
    sections: [
      {
        key: 'overview',
        title: '1. Tổng quan',
        paragraphs: [
          'Lịch sử Việt Nam không bắt đầu từ những trang biên niên sử thành văn xuất hiện vào đầu Công nguyên, mà khởi nguồn từ một tiến trình cư trú liên tục kéo dài hàng vạn năm của con người trên dải đất nằm ở ngã tư giao lưu giữa Đông Á và Đông Nam Á. Trong suốt thời kỳ Tiền sử và Sơ sử, cư dân cổ trên lãnh thổ Việt Nam đã trải qua đầy đủ các nấc thang phát triển của kỹ thuật chế tác công cụ: từ đá cuội ghè đẽo (Đá cũ), đá mài lưỡi và đồ gốm (Đá mới), đến nghệ thuật đúc đồng thau tinh xảo và rèn sắt (Thời đại Kim khí).',
          'Điểm nổi bật nhất được giới khảo cổ học khẳng định từ nửa sau thế kỷ XX là tính kế thừa nội sinh và liên tục của chuỗi văn hóa ở miền Bắc Việt Nam: từ Sơn Vi sang Hòa Bình – Bắc Sơn, rồi từ Phùng Nguyên qua Đồng Đậu, Gò Mun để hội tụ thành đỉnh cao Văn hóa Đông Sơn. Cùng thời điểm với Đông Sơn ở Bắc Bộ và Bắc Trung Bộ, trên lãnh thổ Việt Nam hiện nay còn tồn tại hai trung tâm văn hóa kim khí rực rỡ khác là Văn hóa Sa Huỳnh ở miền Trung và Văn hóa Đồng Nai ở miền Nam. Ba dòng chảy này hợp thành bức tranh đa trung tâm, giàu bản sắc của thời kỳ sơ sử Việt Nam trước khi bước vào quỹ đạo của các nhà nước cổ đại.',
        ],
        keyPoints: [
          'Lãnh thổ Việt Nam là một không gian cư trú cổ liên tục, không bị đứt gãy bởi các chu kỳ băng hà cực đoan như vùng ôn đới.',
          'Chuỗi Phùng Nguyên – Đồng Đậu – Gò Mun – Đông Sơn chứng minh sự phát triển tại chỗ từ Thời đại Đồng thau sang Thời đại Sắt sớm.',
          'Thời kỳ sơ sử mang cấu trúc đa trung tâm rõ rệt: Đông Sơn (Bắc), Sa Huỳnh (Trung) và Đồng Nai (Nam).',
        ],
        epistemicCallout: {
          kind: 'hypothesis',
          title: 'Lưu ý về phương pháp luận khảo cổ học',
          body: 'Do giai đoạn Tiền sử chưa có chữ viết để lại, mọi khái niệm như "Văn hóa Sơn Vi", "Văn hóa Hòa Bình" hay "Văn hóa Đông Sơn" là các đơn vị phân loại khảo cổ học (đặt theo địa danh phát hiện tiêu biểu), không đồng nhất một-một với tên gọi tộc người hay quốc gia trong sử sách đời sau.',
        },
      },
      {
        key: 'context',
        title: '2. Bối cảnh tự nhiên và cổ địa lý',
        paragraphs: [
          'Sự phát triển của cư dân tiền sử Việt Nam gắn bó mật thiết với những biến động lớn của khí hậu và mực nước biển trong giai đoạn chuyển tiếp từ thế Canh Tân (Pleistocene) sang thế Toàn Tân (Holocene). Khoảng 23.000 đến 11.000 năm trước, khi mực nước biển toàn cầu hạ thấp hơn hiện nay hàng chục mét, vùng thềm lục địa vịnh Bắc Bộ và Biển Đông mở rộng đáng kể, tạo thành hành lang di cư thuận lợi cho động thực vật và các nhóm người săn bắt – hái lượm.',
          'Bước sang thời kỳ Toàn Tân (từ khoảng 10.000 năm trước), khí hậu ấm ẩm lên nhanh chóng, kéo theo các đợt biển tiến Holocene trung làm ngập phần lớn đồng bằng châu thổ sông Hồng và sông Cửu Long ngày nay. Chính biến động địa mạo này buộc cư dân Văn hóa Hòa Bình và Bắc Sơn phải tập trung sinh sống trong các hang động đá vôi, mái đá vùng thung lũng núi thấp và các đồi gò ven biển cổ. Chỉ đến khoảng 4.000–3.500 năm trước, khi biển dần thoái và phù sa sông Hồng, sông Mã, sông Cả bồi đắp ổn định các vùng đồng bằng châu thổ mới, con người mới thực sự rời hang động tiến xuống khai phá đồng bằng — mở màn cho thời đại kim khí và văn minh lúa nước.',
        ],
      },
      {
        key: 'deep_causes',
        title: '3. Nguyên nhân sâu xa của bước chuyển văn minh',
        paragraphs: [
          'Động lực sâu xa thúc đẩy cư dân tiền sử Việt Nam chuyển từ đời sống săn bắt – hái lượm sang định cư nông nghiệp nằm ở tính đa dạng sinh học cao của hệ sinh thái rừng nhiệt đới gió mùa và sự thay đổi áp lực tài nguyên sau kỷ băng hà. Trong môi trường rừng thung lũng ẩm ướt, cư dân Hòa Bình sớm tích lũy tri thức sâu sắc về các loài củ, hạt, nhuyễn thể và thực vật hữu ích, dần chuyển từ việc thu lượm thuần túy sang chăm sóc, gieo trồng sơ khai.',
          'Ở tầng sâu hơn, việc chinh phục đồng bằng châu thổ sông Hồng vào thiên niên kỷ II TCN đặt ra một yêu cầu kỹ thuật và tổ chức xã hội hoàn toàn mới. Khác với vùng trung du dễ thoát nước, đồng bằng châu thổ thường xuyên chịu lũ lụt theo mùa gió mùa và ngập mặn ven biển. Để trồng lúa nước ổn định trên quy mô lớn, con người buộc phải cải tiến công cụ (từ cuốc đá sang lưỡi cày đồng), mở rộng mạng lưới trao đổi nguyên liệu (quặng đồng, thiếc, chì ở miền núi trao đổi với lương thực và muối ở đồng bằng – ven biển) và xây dựng những cộng đồng định cư quy mô ngày càng lớn.',
        ],
      },
      {
        key: 'direct_causes',
        title: '4. Động lực trực tiếp dẫn tới đỉnh cao Đông Sơn',
        paragraphs: [
          'Bước nhảy vọt trực tiếp đưa xã hội sơ sử miền Bắc Việt Nam lên trình độ Văn hóa Đông Sơn (từ khoảng thế kỷ VII TCN) là sự trưởng thành vượt bậc của kỹ thuật luyện kim hợp kim đồng – thiếc – chì kết hợp với sự du nhập và làm chủ kỹ thuật rèn sắt. Nhờ nắm vững tỷ lệ pha chế hợp kim và kỹ thuật khuôn đúc hai mang, khuôn đúc sáp chảy có độ chính xác cao, người Đông Sơn chế tạo được hàng loạt nông cụ hiệu suất lớn như lưỡi cày hình cánh bướm, rìu xòe cân, thuổng, liềm.',
          'Năng suất lúa nước tăng vọt nhờ lưỡi cày đồng và sức kéo gia súc đã tạo ra lượng lương thực thặng dư ổn định chưa từng có. Thặng dư kinh tế trực tiếp nuôi dưỡng tầng lớp thợ thủ công chuyên nghiệp (thợ đúc đồng, thợ gốm, thợ mộc đóng thuyền), kích thích giao thương đường sông và đường biển với khu vực Hoa Nam và hải đảo Đông Nam Á, đồng thời làm nảy sinh sự phân hóa giàu nghèo rõ nét trong các khu mộ táng Đông Sơn — tiền đề vật chất trực tiếp cho sự xuất hiện quyền lực chính trị tập trung.',
        ],
      },
      {
        key: 'actors',
        title: '5. Chủ thể cư dân và các cộng đồng văn hóa',
        paragraphs: [
          'Chủ thể sáng tạo nên nền văn minh Đông Sơn là khối cư dân bản địa sống tập trung ở lưu vực sông Hồng, sông Mã và sông Cả — cộng đồng mà các thư tịch cổ sau này gọi là người Lạc Việt. Nghiên cứu nhân chủng học cổ và ngôn ngữ học lịch sử cho thấy họ thuộc phức hợp cư dân Đông Nam Á cổ đại (tiền thân của nhóm ngôn ngữ Việt – Mường thuộc ngữ hệ Nam Á), có quan hệ giao lưu chặt chẽ với các nhóm cư dân ngữ hệ Thái – Kadai ở vùng núi phía Bắc và Nam Đảo ở miền duyên hải.',
          'Cùng thời đại, ở miền Trung (từ Quảng Bình cổ đến Nam Trung Bộ) là chủ nhân Văn hóa Sa Huỳnh — những cư dân thạo nghề đi biển, nổi tiếng với táng thức mộ chum, trang sức khuyên tai hai đầu thú, khuyên tai ba mấu bằng đá quý và thủy tinh, được giới khảo cổ học xem là tiền thân trực tiếp của cư dân vương quốc Champa sau này. Ở lưu vực sông Đồng Nai và miền Đông Nam Bộ là cư dân Văn hóa Đồng Nai với đặc trưng đàn đá, khuôn đúc đồng bằng sa thạch và mạng lưới định cư ven sông rạch, tạo nền tảng tiếp nối sang văn hóa Óc Eo thời kỳ đầu Công nguyên.',
        ],
      },
      {
        key: 'chronology',
        title: '6. Tiến trình phát triển qua các giai đoạn khảo cổ',
        paragraphs: [
          'Giai đoạn Hậu kỳ Đá cũ — Văn hóa Sơn Vi (khoảng 23.000–11.000 năm trước): Phát hiện lần đầu năm 1968 tại Sơn Vi (Lâm Thao, Phú Thọ) và hiện diện tại hàng trăm địa điểm trên các thềm sông cổ ở trung du Bắc Bộ và Bắc Trung Bộ. Cư dân Sơn Vi sống ngoài trời trên các đồi gò, chế tác công cụ từ đá cuội sông bằng kỹ thuật ghè đẽo trực tiếp một mặt tạo ra công cụ chặt thô, mũi nhọn và nạo.',
          'Giai đoạn Đá giữa sang Sơ kỳ Đá mới — Văn hóa Hòa Bình và Bắc Sơn (khoảng 18.000–7.000 năm trước): Văn hóa Hòa Bình (được nữ khảo cổ học Madeleine Colani đặt tên năm 1927 và chính thức công nhận quốc tế năm 1932) đánh dấu bước thích nghi tuyệt vời với hệ sinh thái hang động đá vôi, nổi bật với công cụ hình hạnh nhân, hình đĩa, rìu ngắn và dấu vết sớm của việc sử dụng thực vật trồng. Tiếp nối và giao thoa là Văn hóa Bắc Sơn (Lạng Sơn) với kỹ thuật mài lưỡi rìu đá ("rìu Bắc Sơn"), dấu Bắc Sơn đặc trưng và đồ gốm thô in dấu nan đan.',
          'Giai đoạn Trung và Hậu kỳ Đá mới (khoảng 7.000–4.000 năm trước): Xuất hiện hàng loạt văn hóa đa dạng ở cả ven biển và nội địa như Đa Bút (Thanh Hóa), Quỳnh Văn (Nghệ An), Cái Bèo và Hạ Long (vịnh Bắc Bộ), Bàu Tró (Quảng Bình) và Phùng Nguyên tiền kỳ. Kỹ thuật mài toàn thân công cụ đá, khoan cưa đá tinh xảo và bàn xoay làm gốm hoàn thiện, chuẩn bị cho cuộc cách mạng luyện kim.',
          'Giai đoạn Tiền Đông Sơn và Đông Sơn (khoảng 2000 TCN – thế kỷ I/II CN): Chuỗi di chỉ Phùng Nguyên (sơ kỳ Đồng thau, đồ đá trang sức tinh mỹ đạt đỉnh cao, dấu vết xỉ đồng đầu tiên) -> Đồng Đậu (trung kỳ Đồng thau, công cụ đồng chiếm tỷ lệ đáng kể) -> Gò Mun (hậu kỳ Đồng thau, lưỡi liềm, mũi tên, giáo đồng phổ biến) -> Đông Sơn (thế kỷ VII TCN – thế kỷ I/II CN, đỉnh cao luyện kim đồng thau kết hợp công cụ sắt, trống đồng, thạp đồng, mũi tên, dao găm và mộ thuyền).',
        ],
        keyPoints: [
          'Sơn Vi (~23.000–11.000 BP): Cuội ghè đẽo ngoài trời trên thềm sông cổ.',
          'Hòa Bình – Bắc Sơn (~18.000–7.000 BP): Hang động đá vôi, rìu mài lưỡi, đồ gốm sớm.',
          'Phùng Nguyên – Đồng Đậu – Gò Mun (~2000–700 TCN): Hình thành và trưởng thành nghề luyện kim đồng.',
          'Đông Sơn (~700 TCN – thế kỷ I/II CN): Văn minh lúa nước, trống đồng, phân hóa xã hội sâu sắc.',
        ],
      },
      {
        key: 'analysis',
        title: '7. Phân tích cơ cấu kinh tế, kỹ thuật và đời sống tinh thần',
        paragraphs: [
          'Nền tảng kinh tế của Văn hóa Đông Sơn là nông nghiệp trồng lúa nước định canh kết hợp chăn nuôi (trâu, bò, lợn, chó, gà), đánh bắt thủy sản trên sông biển và thủ công nghiệp chuyên môn hóa cao. Những lưỡi cày đồng cỡ lớn tìm thấy tại Cổ Loa, Làng Vạc hay vùng sông Mã cho thấy người Việt cổ đã biết làm đất sâu, đắp bờ giữ nước và khai thác nhịp điệu thủy triều vùng hạ lưu ("lạc điền").',
          'Trên bình diện kỹ thuật và thẩm mỹ, trống đồng Đông Sơn (đặc biệt là nhóm Heger I như trống Ngọc Lũ, Hoàng Hạ, Cổ Loa, Sông Đà) là một kỳ tích luyện kim cổ đại. Để đúc liền khối một chiếc trống đường kính gần một mét, thành mỏng chỉ vài milimét với hàng trăm họa tiết tinh vi nổi đều trên mặt và tang trống, nghệ nhân Đông Sơn phải làm chủ hoàn toàn nhiệt độ lò nấu, độ thoát khí của khuôn đất sét pha trấu và kỹ thuật phân bố con kê đồng. Trống đồng không đơn thuần là nhạc khí mà đồng thời là biểu tượng quyền lực của thủ lĩnh bộ lạc, vật khí linh thiêng trong lễ cầu mưa – mùa màng và hiệu lệnh tập hợp cộng đồng khi có chiến sự.',
          'Hệ thống hoa văn trên trống và thạp đồng (thạp Đào Thịnh) còn phản ánh một đời sống tinh thần phong phú: tín ngưỡng sùng bái mặt trời và tự nhiên, nghi lễ phồn thực gắn với ước vọng sinh sôi của cư dân nông nghiệp, tập quán ở nhà sàn mái cong hình thuyền, nhuộm răng đen, ăn trầu, đóng khố và chèo thuyền lớn có mái chèo dài. Đây chính là tầng nền văn hóa bản địa bền vững nhất đã giúp người Việt không bị hòa tan trong suốt nghìn năm Bắc thuộc sau này.',
        ],
      },
      {
        key: 'outcomes',
        title: '8. Hệ quả xã hội trực tiếp của thời đại Kim khí',
        paragraphs: [
          'Hệ quả rõ rệt nhất của sự phát triển kinh tế Đông Sơn là quá trình phân tầng xã hội diễn ra nhanh chóng và sâu sắc. Tại các khu mộ táng lớn như Châu Can, Việt Khê, Làng Vạc, Thiệu Dương hay Xuân La, giới khảo cổ ghi nhận sự chênh lệch rất lớn về đồ tùy táng: bên cạnh nhiều ngôi mộ chỉ có vài công cụ lao động hay mảnh gốm đơn sơ, xuất hiện những ngôi mộ thuyền thân cây khoét rỗng chôn theo hàng trăm hiện vật đồng quý giá như trống đồng, thạp đồng, giáo mác, dao găm cán hình người và trang sức ngọc.',
          'Sự phân tầng ấy cho thấy xã hội công xã nguyên thủy bình đẳng đã tan rã, nhường chỗ cho sự hình thành tầng lớp quý tộc – thủ lĩnh quân sự và tôn giáo kiểm soát đất đai, công xưởng luyện kim và các tuyến thương mại đường sông. Đồng thời, số lượng vũ khí đồng (rìu chiến, giáo, lao, dao găm, tấm che ngực, mũi tên) gia tăng đột biến trong tầng văn hóa Đông Sơn muộn chứng tỏ xung đột giữa các liên minh bộ lạc và áp lực phòng thủ từ bên ngoài đã trở thành nhân tố thường trực.',
        ],
      },
      {
        key: 'long_term_impact',
        title: '9. Tác động dài hạn đối với tiến trình lịch sử Việt Nam',
        paragraphs: [
          'Tác động dài hạn lớn nhất của thời kỳ Tiền sử – Sơ sử là việc định hình một "mã gen văn hóa" bản địa đủ mạnh trước khi nền văn minh Trung Hoa tràn xuống phía Nam vào cuối thiên niên kỷ I TCN. Khi nhà Hán áp đặt hệ thống quận huyện và chữ Hán lên Giao Chỉ, họ không đối mặt với một vùng đất trống rỗng về văn hóa, mà đối mặt với một cộng đồng dân cư đông đúc đã định hình hoàn chỉnh nghề trồng lúa nước, thiết chế công xã làng bản, tín ngưỡng thờ cúng tổ tiên – tự nhiên và bản sắc thẩm mỹ Đông Sơn.',
          'Ngoài ra, sự tồn tại song hành của ba trung tâm Đông Sơn – Sa Huỳnh – Đồng Nai từ thời sơ sử giải thích vì sao cấu trúc văn hóa Việt Nam hiện đại mang tính đa dạng vùng miền sâu sắc, là kết quả của tiến trình giao lưu, tiếp biến và hội tụ lịch sử lâu dài giữa miền Bắc, miền Trung và miền Nam.',
        ],
      },
      {
        key: 'significance',
        title: '10. Ý nghĩa lịch sử',
        paragraphs: [
          'Những thành tựu khảo cổ học về hệ thống Sơn Vi – Hòa Bình – Bắc Sơn và Phùng Nguyên – Đông Sơn đã bác bỏ hoàn toàn các học thuyết thực dân cũ đầu thế kỷ XX từng cho rằng kỹ thuật luyện kim và văn minh ở Bắc Việt Nam chỉ là sự truyền bá đơn chiều từ bên ngoài (từ Trung Nguyên hay thậm chí từ Tây Âu). Thay vào đó, dữ liệu địa tầng chứng minh Đông Nam Á lục địa và đặc biệt là lưu vực sông Hồng là một trung tâm phát sinh nông nghiệp sớm và luyện kim đồng thau bản địa độc lập, năng động và có sức lan tỏa rộng khắp khu vực — minh chứng là trống đồng kiểu Đông Sơn được tìm thấy từ Vân Nam, Quảng Tây đến tận đảo Java và quần đảo Maluku ở Indonesia.',
        ],
      },
      {
        key: 'debates',
        title: '11. Vấn đề còn tranh luận và hướng nghiên cứu mở',
        paragraphs: [
          'Thứ nhất, tranh luận về mốc khởi đầu của con người trên lãnh thổ Việt Nam: Bên cạnh chuỗi Sơn Vi – Hòa Bình đã có hệ thống địa tầng và niên đại C14 tương đối chặt chẽ, các phát hiện công cụ đá cũ sớm tại Núi Đọ (Thanh Hóa) hay di chỉ Rộc Tưng – Gò Đá (An Khê, Gia Lai) với giả thuyết niên đại hàng trăm nghìn năm vẫn đang tiếp tục được giới khảo cổ trong nước và quốc tế kiểm chứng chặt chẽ về bối cảnh địa tầng và phương pháp định tuổi tuyệt đối.',
          'Thứ hai, tranh luận về nguồn gốc và niên đại sớm nhất của kỹ nghệ luyện kim đồng và sắt tại Đông Nam Á: Một số học giả quốc tế nhấn mạnh sự giao lưu kỹ thuật sớm giữa đồng bằng sông Hồng với vùng Điền (Vân Nam) và lưu vực sông Dương Tử (những đợt hiệu chỉnh C14 gần đây có xu hướng rút gọn niên đại sớm của một số di chỉ đồng thau khu vực về khoảng thiên niên kỷ II TCN thay vì thiên niên kỷ III TCN), trong khi giới khảo cổ học Việt Nam nhấn mạnh tính liên tục địa tầng không đứt đoạn từ Phùng Nguyên sang Đông Sơn.',
          'Thứ ba, mối quan hệ trực tiếp giữa phổ phân bố Văn hóa Đông Sơn với biên giới địa lý của nước Văn Lang – Âu Lạc trong thư tịch cổ vẫn cần tiếp tục được phân tích thận trọng, tránh đồng nhất giản đơn không gian khảo cổ với lãnh thổ hành chính thời sau.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Khoảng mở khoa học cần theo dõi',
          body: 'Các kết quả phân tích ADN cổ (aDNA), đồng vị chì trong hiện vật đồng Đông Sơn và hiệu chỉnh niên đại phóng xạ AMS trong hai thập kỷ gần đây đang liên tục làm rõ thêm mạng lưới di cư và trao đổi nguyên liệu của cư dân tiền sử Việt Nam. Độc giả cần cập nhật trực tiếp từ Tạp chí Khảo cổ học và hồ sơ khai quật mới.',
        },
      },
    ],
    sourceIds: ['src-khaoco-dongson', 'src-baotang-lsqg', 'src-viensuhoc-lsvn', 'src-nxukhxh-vanlang', 'src-tapchi-ncls'],
    figureIds: ['fig-hung-vuong'],
    eventIds: ['evt-son-vi-hoa-binh-bac-son', 'evt-phung-nguyen-dong-son'],
    relatedArticleIds: ['art-ch-02', 'art-ch-03'],
  },
  {
    id: 'art-ch-02',
    slug: 'van-lang-au-lac-va-thanh-co-loa',
    periodId: 'ch-02',
    title: 'Văn Lang – Âu Lạc và Thành Cổ Loa: Phân định Truyền thuyết, Khảo cổ học và Sử liệu',
    subtitle:
      'Giải mã buổi bình minh dựng nước của người Việt qua lăng kính đối chiếu ba tầng tư liệu: huyền sử dân gian, chứng cứ vật chất khảo cổ học và thư tịch cổ đại',
    timeframe: 'Khoảng thế kỷ VII TCN – năm 179 TCN (theo khung khảo cổ – sử liệu)',
    location: 'Lưu vực sông Hồng, vùng trung du Phong Châu và kinh đô Cổ Loa (Đông Anh, Hà Nội)',
    domains: ['Chính trị & Nhà nước', 'Khảo cổ & Tiền sử', 'Quân sự & Bảo vệ lãnh thổ', 'Văn hóa & Tôn giáo'],
    epistemicKind: 'hypothesis',
    verificationStatus: 'archaeological_hypothesis',
    verificationNote:
      'Chuyên khảo phân tách rõ ba lớp thông tin: (1) Truyền thuyết và huyền sử (Lạc Long Quân – Âu Cơ, 18 đời Hùng Vương, nỏ thần Kim Quy); (2) Bằng chứng khảo cổ học thực chứng (Văn hóa Đông Sơn, ba vòng thành Cổ Loa, kho mũi tên đồng Cầu Vực); và (3) Sử liệu thành văn biên soạn muộn hơn cần phê phán sử liệu.',
    readingTimeMinutes: 15,
    wordCount: 3314,
    updatedAt: '2026-12-07',
    abstract:
      'Thời đại Văn Lang – Âu Lạc giữ vị trí nền tảng trong ký ức dân tộc Việt Nam, nhưng lại là giai đoạn khó nghiên cứu nhất do thiếu vắng chữ viết bản địa đương thời. Bài viết áp dụng phương pháp phê phán sử liệu hiện đại để bóc tách lớp huyền thoại khỏi cốt lõi lịch sử, phân tích nguyên nhân ra đời của nhà nước sơ khai Văn Lang, bước nhảy vọt về thiết chế quân sự – đô thị tại Thành Cổ Loa thời Âu Lạc và những bài học từ sự thất bại trước Triệu Đà.',
    archivalPlate: {
      catalogCode: 'VH-CH02-CL01',
      title: 'Bình đồ ba vòng thành lũy đất và hào nước di tích Thành Cổ Loa',
      eraLabel: 'Thời kỳ Âu Lạc – Đông Sơn muộn · Thế kỷ III – II TCN',
      locationLabel: 'Xã Cổ Loa, huyện Đông Anh, Hà Nội · Khu di tích Quốc gia đặc biệt',
      caption:
        'Cấu trúc thành lũy khép kín lợi dụng hệ thống sông Hoàng Giang và đầm hồ tự nhiên, kết hợp công xưởng đúc mũi tên đồng Cầu Vực — bằng chứng vật chất trực tiếp về quyền lực nhà nước sơ khai ở đồng bằng sông Hồng.',
      attributionNote:
        'Tư liệu mô phỏng học thuật dựa trên kết quả khảo sát địa tầng và báo cáo khai quật Thành Cổ Loa của Viện Khảo cổ học và Bảo tàng Lịch sử Quốc gia.',
      motif: 'citadel',
    },
    sections: [
      {
        key: 'overview',
        title: '1. Tổng quan: Ba lớp tư liệu của buổi đầu dựng nước',
        paragraphs: [
          'Trong lịch sử Việt Nam, giai đoạn Văn Lang – Âu Lạc là bản lề nối liền xã hội tiền sử với lịch sử thành văn, đồng thời là nơi giao thoa phức tạp nhất giữa ký ức thần thoại và thực tại lịch sử. Nếu tiếp cận một cách thiếu phê phán, người đọc dễ rơi vào hai thái cực sai lệch: hoặc tin hoàn toàn vào niên đại huyền sử như "Kinh Dương Vương năm 2879 TCN" và "18 đời Hùng Vương trị vì hơn 2.600 năm" như dữ kiện thực chứng; hoặc cực đoan phủ nhận toàn bộ sự tồn tại của thời đại Hùng Vương và nước Âu Lạc chỉ vì thiếu văn bản đương thời.',
          'Sử học và khảo cổ học hiện đại giải quyết bài toán này bằng cách bóc tách ba lớp tư liệu độc lập nhưng bổ trợ cho nhau. Lớp thứ nhất là kho tàng truyền thuyết dân gian và thần tích (Lạc Long Quân – Âu Cơ, Bánh chưng – Bánh dày, Sơn Tinh – Thủy Tinh, Thánh Gióng, Mỵ Châu – Trọng Thủy) — vốn không phải biên niên sử theo nghĩa hẹp mà là "mã văn hóa" lưu giữ ký ức tập thể về trị thủy, nông nghiệp và giữ nước. Lớp thứ hai là sử liệu thành văn cổ đại (các ghi chép ngắn trong sử sách Trung Hoa từ thời Hán – Tấn cùng phần Ngoại kỷ trong Đại Việt sử ký toàn thư biên soạn từ thế kỷ XV). Lớp thứ ba, có độ tin cậy vật chất cao nhất, là hệ thống bằng chứng khảo cổ học thời Đông Sơn và di tích Thành Cổ Loa.',
        ],
        epistemicCallout: {
          kind: 'legend',
          title: 'Phân định rạch ròi Truyền thuyết và Dữ kiện lịch sử',
          body: 'Các chi tiết như "mốc năm 2879 TCN", "bọc trăm trứng", "chính xác 18 vị vua Hùng nối ngôi nhau" hay "nỏ thần móng Rùa Vàng bắn một phát hạ hàng vạn quân" thuộc phạm trù truyền thuyết (legend) và biểu tượng văn hóa, tuyệt đối không phải dữ kiện lịch sử đã kiểm chứng. Cốt lõi có cơ sở khảo cổ là sự hình thành một nhà nước sơ khai ở lưu vực sông Hồng vào khoảng thế kỷ VII–III TCN và trung tâm quyền lực Cổ Loa vào thế kỷ III–II TCN.',
        },
      },
      {
        key: 'context',
        title: '2. Bối cảnh hình thành nhà nước sơ khai ở lưu vực sông Hồng',
        paragraphs: [
          'Vào khoảng thế kỷ VIII–VII TCN, đồng bằng Bắc Bộ và Bắc Trung Bộ đã bước vào giai đoạn phát triển rực rỡ của Văn hóa Đông Sơn. Mật độ dân cư dọc theo các chi lưu sông Hồng, sông Thái Bình, sông Mã tăng nhanh, hình thành hàng trăm làng xóm định cư trù phú sống dựa vào cây lúa nước. Tuy nhiên, đây cũng là giai đoạn thiên nhiên và địa chính trị đặt ra những thách thức vượt quá khả năng giải quyết của từng công xã làng bản riêng lẻ.',
          'Về mặt tự nhiên, hệ thống sông Hồng có độ dốc lớn, lưu lượng nước mùa mưa tăng đột biến dễ gây vỡ bờ, ngập úng diện rộng, đòi hỏi sự phối hợp lao động liên làng, liên vùng để đắp đê phòng lũ và khơi mương dẫn nước. Về mặt địa chính trị khu vực, ở phía Bắc, thời kỳ Xuân Thu – Chiến Quốc rồi cuộc thống nhất của đế chế Tần (221 TCN) tạo ra làn sóng di cư và áp lực bành trướng quân sự ngày càng mạnh xuống vùng Bách Việt phía nam sông Dương Tử. Chính áp lực kép từ thiên nhiên và chiến tranh đã trở thành chất xúc tác thúc đẩy các bộ lạc người Lạc Việt và Âu Việt xích lại gần nhau.',
        ],
      },
      {
        key: 'deep_causes',
        title: '3. Nguyên nhân sâu xa: Trị thủy, nông nghiệp và phân hóa xã hội',
        paragraphs: [
          'Khác với mô hình hình thành nhà nước dựa chủ yếu vào mâu thuẫn giai cấp đối kháng gay gắt ở một số nền văn minh Địa Trung Hải cổ đại, quá trình ra đời của nhà nước sơ khai Văn Lang mang đậm đặc trưng của "phương thức sản xuất châu Á" kết hợp với yêu cầu cố kết cộng đồng. Sự phát triển của công cụ đồng thau làm nảy sinh thặng dư kinh tế và tầng lớp quý tộc thủ lĩnh (về sau sử cũ gọi là Lạc hầu, Lạc tướng), nhưng sự phân hóa giai cấp vẫn chưa phá vỡ hoàn toàn cấu trúc công xã nông thôn ("kẻ", "chạ") có tính tự trị cao.',
          'Hai nhu cầu sinh tồn mang tính tập thể — trị thủy để bảo vệ mùa màng (được mã hóa sâu sắc trong truyền thuyết Sơn Tinh – Thủy Tinh) và liên kết quân sự để tự vệ (được phản ánh qua truyền thuyết Thánh Gióng) — đã trao cho thủ lĩnh bộ lạc mạnh nhất (bộ lạc Văn Lang ở vùng hợp lưu sông Đà, sông Lô, sông Thao) quyền uy điều phối chung. Quyền lực công cộng vì lợi ích chung dần dần chuyển hóa thành quyền lực chính trị thường trực của một nhà nước sơ khai (hay liên minh siêu bộ lạc có thiết chế nhà nước sớm).',
        ],
      },
      {
        key: 'direct_causes',
        title: '4. Nguyên nhân trực tiếp của bước chuyển từ Văn Lang sang Âu Lạc',
        paragraphs: [
          'Cuối thế kỷ III TCN, sau khi thống nhất Trung Nguyên, Tần Thủy Hoàng phát động cuộc viễn chinh quy mô lớn (khoảng 50 vạn quân theo sử sách nhà Hán) tiến xuống chinh phục các tộc người Bách Việt (từ khoảng năm 218–214 TCN). Đối mặt với đội quân chính quy hùng mạnh của đế chế Tần, cư dân Tây Âu (Âu Việt ở vùng núi phía Bắc và Quảng Tây) cùng Lạc Việt (đồng bằng sông Hồng) đã tiến hành cuộc kháng chiến bền bỉ nhiều năm, sử dụng lối đánh du kích rừng núi khiến tướng Tần là Đồ Thư tử trận.',
          'Trong lò lửa của cuộc kháng chiến chống Tần ấy, mô hình liên minh lỏng lẻo của Văn Lang bộc lộ giới hạn về năng lực chỉ huy tập trung. Thủ lĩnh người Âu Việt là Thục Phán (có uy tín quân sự lớn sau kháng chiến) đã hợp nhất khối Âu Việt và Lạc Việt, lập ra nhà nước Âu Lạc và xưng là An Dương Vương. Quá trình thay thế này trong nhiều nghiên cứu hiện đại được nhìn nhận không chỉ đơn thuần là một cuộc chinh phục vũ trang, mà là sự tái cấu trúc và nâng cấp thiết chế nhà nước từ dạng liên minh bộ lạc trung du sang một vương quốc có quân đội thường trực và kinh thành phòng thủ kiên cố.',
        ],
      },
      {
        key: 'actors',
        title: '5. Các chủ thể lịch sử và cấu trúc quyền lực',
        paragraphs: [
          'Tầng lớp lãnh đạo thời Văn Lang theo ghi chép truyền thống gồm Hùng Vương đứng đầu, giúp việc có Lạc hầu, đứng đầu các bộ (15 bộ theo sử cũ) là Lạc tướng, dưới nữa là các Bồ chính quản lý từng công xã làng bản. Dù tên gọi Hán – Việt hóa trong sử sách đời sau mang dấu ấn của người chép sử trung đại, cấu trúc phân tầng hai – ba cấp từ thủ lĩnh tối cao xuống thủ lĩnh vùng và già làng là hoàn toàn phù hợp với mô hình xã hội tiền nhà nước và nhà nước sơ khai (chiefdom tiến lên early state) trong nhân học chính trị.',
          'Đến thời Âu Lạc, An Dương Vương đóng vai trò nguyên thủ tập trung quyền lực mạnh mẽ hơn. Đáng chú ý là sự xuất hiện của các nhân vật gắn với kỹ thuật quân sự như Cao Lỗ (tướng phụ trách chế tác vũ khí, gắn với hình tượng nỏ Liên Châu) và đối thủ chính trị trực tiếp là Triệu Đà — nguyên quận úy nhà Tần nhân lúc nhà Tần sụp đổ đã lập nước Nam Việt ở Phiên Ngung (Quảng Đông) rồi tìm cách thôn tính Âu Lạc để mở rộng căn cứ đối trọng với nhà Tây Hán.',
        ],
      },
      {
        key: 'chronology',
        title: '6. Khung diễn trình lịch sử theo đối chiếu khảo cổ và thư tịch',
        paragraphs: [
          'Khoảng thế kỷ VII – IV TCN: Văn hóa Đông Sơn hình thành và phát triển mạnh ở lưu vực sông Hồng, sông Mã, sông Cả. Mạng lưới định cư dày đặc xuất hiện tại vùng ngã ba Bạch Hạc – Phú Thọ và vùng đồng bằng trung tâm. Đây là khung thời gian khoa học phù hợp nhất cho sự hình thành và vận hành của nhà nước sơ khai Văn Lang.',
          'Khoảng cuối thế kỷ III TCN (khoảng 218–208 TCN theo nhiều nhà sử học đối chiếu với chiến dịch chống Tần; riêng Đại Việt sử ký toàn thư chép sớm hơn là năm 257 TCN): Cuộc kháng chiến của người Tây Âu – Lạc Việt chống quân Tần diễn ra quyết liệt; Thục Phán hợp nhất Âu Việt và Lạc Việt, lập nước Âu Lạc và chuyển trung tâm quyền lực từ vùng đồi núi trung du xuống Cổ Loa.',
          'Giai đoạn xây dựng và vận hành kinh đô Cổ Loa (cuối thế kỷ III – đầu thế kỷ II TCN): Nhà nước Âu Lạc huy động nhân lực quy mô lớn đắp ba vòng thành đất nện, đào hệ thống hào nước thông với sông Hoàng Giang để làm bến thủy quân, đồng thời tổ chức lò đúc vũ khí tập trung tại khu vực Đền Thượng – Cầu Vực.',
          'Khoảng năm 179 TCN (có thuyết dựa trên sử liệu Hán đặt vào khoảng năm 180–179 TCN): Sau những lần tiến công quân sự thất bại trước hệ thống phòng thủ Cổ Loa, Triệu Đà dùng kế hòa hiếu, nội gián làm suy yếu bộ máy chỉ huy Âu Lạc rồi bất ngờ tấn công chiếm thành Cổ Loa, sáp nhập Âu Lạc vào nước Nam Việt.',
        ],
        keyPoints: [
          'Thế kỷ VII–III TCN: Không gian khảo cổ Đông Sơn tương ứng với giai đoạn hình thành nhà nước sơ khai Văn Lang.',
          'Cuối thế kỷ III TCN: Hợp nhất Âu Việt – Lạc Việt, lập nước Âu Lạc và dời trung tâm xuống vùng đỉnh đồng bằng.',
          'Khai quật Cổ Loa xác nhận lớp đất đắp cổ nhất thuộc thời Đông Sơn muộn (khoảng thế kỷ III–II TCN) cùng hàng vạn mũi tên đồng ba cạnh.',
          'Khoảng năm 179 TCN: Triệu Đà thôn tính Âu Lạc, khép lại thời kỳ độc lập sơ sử đầu tiên.',
        ],
      },
      {
        key: 'analysis',
        title: '7. Phân tích chuyên sâu: Ý nghĩa địa – chính trị của Thành Cổ Loa và kỹ thuật quân sự',
        paragraphs: [
          'Việc An Dương Vương chuyển trung tâm quyền lực từ vùng trung du Phong Châu xuống Cổ Loa (bắc sông Hồng) mang ý nghĩa địa – chính trị mang tính cách mạng. Cổ Loa nằm ngay đỉnh tam giác châu thổ, nơi giao hội của mạng lưới sông Hồng – sông Đuống – sông Cầu thông qua sông Hoàng Giang, vừa thuận lợi kiểm soát nông nghiệp đồng bằng màu mỡ, vừa có khả năng cơ động thủy quân nhanh chóng ra biển hoặc ngược lên vùng núi phía Bắc. Chính sự dịch chuyển này mở đường cho vị thế trung tâm của vùng đất Hà Nội trong suốt lịch sử Việt Nam về sau.',
          'Các đợt khai quật khảo cổ học lớn tại Cổ Loa (đặc biệt các hố thám sát cắt qua thành Trung và thành Ngoại trong những thập niên đầu thế kỷ XXI) đã cung cấp bằng chứng cực kỳ quan trọng: tường thành Cổ Loa được đắp bằng kỹ thuật đầm nén từng lớp đất có quy hoạch chặt chẽ, tổng khối lượng đất đào đắp ước tính lên tới hàng triệu mét khối, kết hợp tận dụng địa hình gò đồi tự nhiên và hào nước nối liền tạo thành một pháo đài thủy – bộ liên hoàn. Một xã hội bộ lạc tản mạn không thể nào tổ chức cung ứng lương thực, thiết kế và huy động hàng vạn lao động liên tục như vậy nếu không có một thiết chế nhà nước trung ương đủ mạnh.',
          'Bên cạnh đó, việc phát hiện kho khoảng một vạn mũi tên đồng ba cạnh tại Cầu Vực (năm 1959) cùng các khuôn đúc mũi tên bằng đá và dấu tích lò luyện kim ngay trong khu vực nội thành cho thấy nhà nước Âu Lạc đã đạt tới trình độ tiêu chuẩn hóa sản xuất vũ khí. Mũi tên đồng ba cạnh có tính khí động học cao, kết hợp với lẫy nỏ cơ khí bằng đồng, chính là cơ sở vật chất thực tế đứng sau truyền thuyết "nỏ thần bắn một phát chết nhiều quân giặc". Sự sụp đổ của Âu Lạc năm 179 TCN vì thế không hẳn do yếu kém thuần túy về kỹ thuật phòng thủ, mà phản ánh sự chênh lệch về tiềm lực kinh tế – hành chính giữa một nhà nước sơ khai non trẻ với bộ máy quận huyện chuyên nghiệp mang trình độ tổ chức kiểu Tần – Hán của Triệu Đà, cộng thêm mâu thuẫn nội bộ và sự mất cảnh giác chính trị trong triều đình An Dương Vương.',
        ],
      },
      {
        key: 'outcomes',
        title: '8. Kết quả và sự chuyển tiếp lịch sử',
        paragraphs: [
          'Dù tồn tại trong khoảng thời gian tương đối ngắn, hai nhà nước sơ khai Văn Lang và Âu Lạc đã kịp hoàn thành sứ mệnh lịch sử trọng đại: định hình một không gian lãnh thổ cư trú ổn định của người Việt cổ ở lưu vực sông Hồng – sông Mã – sông Cả, thiết lập mô hình tổ chức hành chính địa phương (Lạc tướng, công xã làng bản) và xây dựng nền tảng ý thức cộng đồng chung.',
          'Chính vì cấu trúc xã hội Văn Lang – Âu Lạc đã đạt độ cố kết cao trước năm 179 TCN, cả nhà Triệu lẫn nhà Tây Hán trong hơn hai thế kỷ đầu đều không thể xóa bỏ ngay lập tức tầng lớp thủ lĩnh bản địa mà buộc phải duy trì chế độ cai trị gián tiếp thông qua các Lạc tướng ("dùng tục cũ mà trị"). Sự thất bại của Âu Lạc mở đầu thời Bắc thuộc, nhưng di sản văn hóa – xã hội của nó trở thành "tấm khiên" sống còn giúp dân tộc Việt tồn tại qua một nghìn năm bị đô hộ.',
        ],
      },
      {
        key: 'long_term_impact',
        title: '9. Tác động lâu dài trong tâm thức và thiết chế quốc gia Việt Nam',
        paragraphs: [
          'Tác động sâu bền nhất của thời đại Văn Lang – Âu Lạc nằm ở lĩnh vực bản sắc và tính chính danh lịch sử. Từ thế kỷ X trở đi, khi giành lại độc lập, các triều đại Ngô, Đinh, Tiền Lê, Lý, Trần, Lê đều ý thức sâu sắc việc nối lại mạch nguồn từ thời Hùng Vương và An Dương Vương. Không phải ngẫu nhiên mà ngay sau Chiến thắng Bạch Đằng năm 938, Ngô Quyền đã chọn chính Cổ Loa làm kinh đô để tuyên bố sự phục hồi chủ quyền sau hơn một thiên niên kỷ gián đoạn.',
          'Đến thời Lê sơ (thế kỷ XV), việc đưa Hồng Bàng thị và thời đại Hùng Vương vào mở đầu Đại Việt sử ký toàn thư cùng câu khẳng định trong Bình Ngô đại cáo ("Từ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập") là nỗ lực tự giác của giới trí thức Đại Việt nhằm xây dựng một chiều dài lịch sử độc lập, ngang hàng với lịch sử các triều đại phương Bắc. Tín ngưỡng thờ cúng Hùng Vương tại Phú Thọ ngày nay là kết tinh sống động của tiến trình lịch sử – văn hóa lâu dài đó.',
        ],
      },
      {
        key: 'significance',
        title: '10. Ý nghĩa lịch sử',
        paragraphs: [
          'Nghiên cứu nghiêm túc về Văn Lang – Âu Lạc giúp chúng ta nhận thức rõ rằng nhà nước đầu tiên của người Việt không phải là sản phẩm "ban phát" hay sao chép từ nền văn minh bên ngoài, mà là kết quả tự thân của quá trình phát triển kinh tế nông nghiệp lúa nước, luyện kim Đông Sơn và nhu cầu sinh tồn cộng đồng. Đồng thời, bài học Cổ Loa để lại thông điệp lịch sử vượt thời gian: một công trình quân sự kiên cố đến đâu hay vũ khí hiện đại đến mấy vẫn có thể sụp đổ nếu đánh mất sự đoàn kết nội bộ, lòng tin của nhân dân và sự tỉnh táo trước âm mưu ngoại giao – tình báo từ bên ngoài.',
        ],
      },
      {
        key: 'debates',
        title: '11. Các tranh luận học thuật nổi bật',
        paragraphs: [
          'Tranh luận về tính chất nhà nước Văn Lang: Nhiều học giả trong nước gọi Văn Lang là "nhà nước sơ khai" (early state) xuất hiện vào khoảng thế kỷ VII TCN; trong khi một số nhà khảo cổ và sử học quốc tế thận trọng hơn, cho rằng xã hội Đông Sơn trước Cổ Loa gần với mô hình "liên minh tù trưởng phức hợp" (complex chiefdom) và chỉ từ quy mô huy động lao động đồ sộ tại Cổ Loa (thế kỷ III–II TCN) mới thực sự hội đủ tiêu chí của một nhà nước cổ đại hoàn chỉnh.',
          'Tranh luận về niên đại và xuất thân của An Dương Vương: Sử cũ Việt Nam chép An Dương Vương trị vì 50 năm (257–208 TCN), nhưng nhiều nhà sử học hiện đại đối chiếu với Sử ký Tư Mã Thiên và Hán thư lại cho rằng nước Âu Lạc tồn tại khoảng năm 208–179 TCN (tức ngay sau khi người Tây Âu – Lạc Việt đánh bại quân Tần). Tương tự, giả thuyết về gốc gác "Thục Phán" (thủ lĩnh bộ lạc Tây Âu vùng Cao Bằng – Quảng Tây hay hậu duệ vương tộc nước Thục ở Tứ Xuyên di cư xuống phương Nam) vẫn chưa có đồng thuận tuyệt đối.',
          'Tranh luận về các lớp kiến trúc tại Thành Cổ Loa: Việc phát hiện ngói ống và đầu ngói ống mang phong cách kiến trúc phương Bắc trong một số lớp địa tầng Cổ Loa đặt ra câu hỏi học thuật thú vị về mức độ giao lưu kỹ thuật xây dựng giữa Âu Lạc với khu vực Hoa Nam – nhà Tần, cũng như giai đoạn tu bổ thành dưới thời Triệu Đà và thời thuộc Hán sau này.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Trạng thái học thuật hiện nay',
          body: 'Giới khảo cổ học đang tiếp tục khai quật và phân tích niên đại các lớp đất đắp tại thành Cổ Loa. Vì vậy, mọi mốc năm tuyệt đối về lên ngôi hay sụp đổ của An Dương Vương (257–208 TCN hay 208–179 TCN) cần được trình bày song song như hai hệ giả thuyết sử học cần đối chiếu, không chọn một mốc làm chân lý duy nhất.',
        },
      },
    ],
    sourceIds: ['src-nxukhxh-vanlang', 'src-khaoco-dongson', 'src-baotang-lsqg', 'src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-tapchi-ncls'],
    figureIds: ['fig-hung-vuong', 'fig-an-duong-vuong'],
    eventIds: ['evt-nha-nuoc-van-lang', 'evt-thanh-co-loa-au-lac'],
    relatedArticleIds: ['art-ch-01', 'art-ch-03'],
  },
  {
    id: 'art-ch-03',
    slug: 'bac-thuoc-va-chien-thang-bach-dang-938',
    periodId: 'ch-03',
    title: 'Một thiên niên kỷ Bắc thuộc và Bước ngoặt Chiến thắng Bạch Đằng năm 938',
    subtitle:
      'Cơ chế đô hộ và đồng hóa của các triều đại phương Bắc, sức sống bền bỉ của cộng đồng làng xã Việt và chuỗi khởi nghĩa dẫn tới kỷ nguyên độc lập',
    timeframe: 'Năm 179 TCN – năm 938',
    location: 'Giao Chỉ, Cửu Chân, Nhật Nam, Giao Châu, An Nam Đô hộ phủ và cửa sông Bạch Đằng',
    domains: ['Quân sự & Bảo vệ lãnh thổ', 'Chính trị & Nhà nước', 'Văn hóa & Tôn giáo', 'Xã hội & Pháp luật'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    verificationNote:
      'Các sự kiện chính trị và khởi nghĩa lớn (Hai Bà Trưng, Bà Triệu, Lý Bí, Mai Thúc Loan, Phùng Hưng, họ Khúc, Dương Đình Nghệ, Ngô Quyền) được xác nhận chéo qua sử thư Trung Hoa đương thời và quốc sử Việt Nam; riêng cách định danh địa vị nhà Triệu (179–111 TCN) và các chi tiết truyền thuyết quanh nhân vật khởi nghĩa được tách bạch rõ.',
    readingTimeMinutes: 15,
    wordCount: 3388,
    updatedAt: '2026-12-07',
    abstract:
      'Hơn một nghìn năm Bắc thuộc (179 TCN – 938) là thử thách tồn vong khắc nghiệt nhất trong lịch sử dân tộc Việt Nam. Bài viết phân tích sâu hai tiến trình song hành: một mặt là nỗ lực trực trị, bóc lột và Hán hóa có hệ thống của các đế chế từ Hán đến Đường; mặt khác là khả năng bảo lưu tiếng nói, làng xã, bản sắc kết hợp với tiếp biến chọn lọc văn hóa khu vực và phong trào đấu tranh vũ trang bền bỉ, kết tinh thành Chiến thắng Bạch Đằng năm 938.',
    archivalPlate: {
      catalogCode: 'VH-CH03-BD938',
      title: 'Sơ đồ địa hình thủy triều cửa sông Bạch Đằng và trận địa cọc ngầm năm 938',
      eraLabel: 'Cuối năm 938 · Kết thúc hơn 1.000 năm Bắc thuộc',
      locationLabel: 'Cửa sông Bạch Đằng (vùng Quảng Ninh – Hải Phòng ngày nay)',
      caption:
        'Sự kết hợp giữa lợi thế biên độ thủy triều lớn vùng cửa biển Đông Bắc, trận địa cọc gỗ bịt sắt và nghệ thuật nhử địch của Ngô Quyền đã đập tan hoàn toàn mưu đồ thôn tính của thủy quân Nam Hán.',
      attributionNote:
        'Trình bày thư mục lịch sử quân sự tham chiếu Đại Việt sử ký toàn thư, Khâm định Việt sử Thông giám cương mục và Lịch sử Việt Nam (Viện Sử học).',
      motif: 'river-stakes',
    },
    sections: [
      {
        key: 'overview',
        title: '1. Tổng quan về một thiên niên kỷ thử thách tồn vong',
        paragraphs: [
          'Kéo dài hơn một nghìn năm — từ khi Triệu Đà thôn tính Âu Lạc (khoảng 179 TCN) rồi nhà Tây Hán sáp nhập nước Nam Việt (111 TCN) cho đến khi Ngô Quyền đánh tan thủy quân Nam Hán trên sông Bạch Đằng (938) — thời kỳ Bắc thuộc là giai đoạn lịch sử đặc biệt sâu sắc và nhiều tầng nghĩa. Hầu hết các cộng đồng thuộc khối Bách Việt ở phía nam sông Dương Tử (như Mân Việt, Đông Âu, Nam Việt ở Lưỡng Quảng) đã dần bị hòa tan vào quỹ đạo văn hóa – chính trị Trung Hoa trong cùng thiên niên kỷ đó; duy chỉ có người Việt ở lưu vực sông Hồng – sông Mã – sông Cả vẫn giữ vững được ngôn ngữ, ý thức cộng đồng và cuối cùng tách ra dựng lại quốc gia độc lập lâu dài.',
          'Hiểu thời kỳ Bắc thuộc không thể chỉ nhìn như một chuỗi đơn tuyến của áp bức và nổi dậy, mà cần đặt trong phép biện chứng giữa "đồng hóa và chống đồng hóa", "áp đặt và tiếp biến". Trong hơn mười thế kỷ ấy, xã hội người Việt không đứng yên bất động ở trạng thái Đông Sơn, mà đã chuyển hóa sâu sắc: tiếp thu kỹ thuật sản xuất mới, chữ Hán, Phật giáo, Đạo giáo và mô hình tổ chức hành chính – quân sự, rồi Việt hóa chúng để trở thành vũ khí tinh thần và năng lực tổ chức nhằm giành lại chính quyền vào thế kỷ X.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Vấn đề mốc khởi đầu thời kỳ Bắc thuộc: 179 TCN hay 111 TCN?',
          body: 'Phần lớn sử học hiện đại Việt Nam tính mốc mở đầu Bắc thuộc từ năm 179 TCN (khi Âu Lạc bị Triệu Đà sáp nhập vào Nam Việt). Tuy nhiên, một số bộ quốc sử trung đại (như Đại Việt sử ký toàn thư) lại xếp nhà Triệu là một triều đại chính thống, và nhiều nhà nghiên cứu quốc tế đặt mốc Bắc thuộc thực chất từ năm 111 TCN khi đế chế Tây Hán tiêu diệt Nam Việt để trực tiếp đặt bộ máy quận huyện.',
        },
      },
      {
        key: 'context',
        title: '2. Bối cảnh địa – chính trị của đế chế phương Bắc tại Giao Châu',
        paragraphs: [
          'Đối với các triều đại phong kiến Trung Hoa từ Hán, Ngô, Tấn, Tống, Tề, Lương đến Tùy, Đường, vùng đất Giao Chỉ – Cửu Chân – Nhật Nam (về sau là Giao Châu rồi An Nam Đô hộ phủ) giữ vị trí chiến lược kép. Một mặt, đây là vùng biên viễn giàu lâm thổ sản quý hiếm (ngọc trai, sừng tê, ngà voi, đồi mồi, hương liệu, gỗ quý) và có dân số nông nghiệp đông đúc bậc nhất phương Nam, đủ khả năng cung ứng tô thuế và nhân lực lớn. Mặt khác, cảng thị vùng Giao Châu nằm trên tuyến hải thương quốc tế nối liền Trung Hoa với Đông Nam Á hải đảo, Ấn Độ và Tây Á — tuyến "Con đường tơ lụa trên biển" đang ngày càng hưng thịnh.',
          'Chính vì giá trị kinh tế và thương mại đó, mỗi khi một triều đại trung ương tập quyền mạnh hình thành ở Trung Nguyên (như Tây Hán, Đông Hán, Tùy, Đường), họ lập tức siết chặt bộ máy cai trị ở Giao Châu. Ngược lại, mỗi khi Trung Hoa rơi vào loạn lạc, phân liệt (cuối Đông Hán, thời Nam – Bắc triều, cuối Đường – Ngũ Đại Thập Quốc), sự kiểm soát từ trung ương suy yếu, mở ra khoảng trống chiến lược cho các tầng lớp hào trưởng và nhân dân bản địa nổi dậy giành quyền tự chủ.',
        ],
      },
      {
        key: 'deep_causes',
        title: '3. Nguyên nhân sâu xa của phong trào đấu tranh kéo dài suốt mười thế kỷ',
        paragraphs: [
          'Mâu thuẫn cơ bản và thường trực nhất suốt thời Bắc thuộc là mâu thuẫn dân tộc giữa chính quyền đô hộ ngoại bang với cộng đồng cư dân bản địa có bản sắc văn hóa – xã hội đã định hình từ thời Đông Sơn. Từ sau cuộc đàn áp Hai Bà Trưng năm 43, nhà Đông Hán xóa bỏ hoàn toàn chế độ Lạc tướng tự trị, trực tiếp đưa quan lại người Hán xuống cai trị tới cấp huyện, áp đặt luật pháp Hán, đẩy mạnh di dân người Hán sang sống xen kẽ (chính sách "đồng cư") và cưỡng bức thay đổi phong tục tập quán.',
          'Song hành với áp bức văn hóa – chính trị là cơ chế bóc lột kinh tế tàn khốc. Quan lại đô hộ coi chức vụ ở phương Nam là nơi vơ vét tài sản thông qua thuế thân, thuế ruộng, lao dịch nặng nề và đặc biệt là chế độ cống nạp sản vật quý nguy hiểm (lặn biển mò ngọc trai, vào rừng sâu săn voi lấy ngà). Chính sách phân biệt đối xử với tầng lớp trí thức và hào trưởng bản địa (điển hình là chế độ sĩ tộc khắt khe thời nhà Lương khiến những người tài như Tinh Thiều bị khinh miệt) đã đẩy cả tầng lớp tinh hoa địa phương lẫn nông dân công xã đứng chung một chiến tuyến chống ách đô hộ.',
        ],
      },
      {
        key: 'direct_causes',
        title: '4. Những bước ngoặt trực tiếp dẫn đến cục diện thế kỷ X',
        paragraphs: [
          'Đến cuối thế kỷ IX, bộ máy thống trị của nhà Đường tại An Nam Đô hộ phủ suy sụp toàn diện sau các cuộc chiến tranh kéo dài với Nam Chiếu (862–866) và cuộc khởi nghĩa nông dân Hoàng Sào làm rung chuyển đế chế Đường. Nạn phiên trấn cát cứ khắp Trung Hoa khiến triều đình Trường An không còn đủ nguồn lực tài chính lẫn quân sự để duy trì một đội quân viễn chinh thường trực ở phương Nam.',
          'Năm 905, khi Tiết độ sứ Tĩnh Hải quân Độc Cô Tổn bị cách chức, hào trưởng bản địa Khúc Thừa Dụ lập tức chớp lấy thời cơ lịch sử tiến vào thành Đại La giành quyền tự chủ. Ba thập kỷ tự chủ liên tiếp dưới thời họ Khúc (905–930) và Dương Đình Nghệ (931–937) đã tôi luyện một lực lượng quân sự – hành chính thuần Việt trưởng thành. Khi tên phản bội Kiều Công Tiễn sát hại Dương Đình Nghệ năm 937 và cầu cứu nhà Nam Hán (một chính quyền cát cứ ở Quảng Châu đang nuôi mộng nuốt trọn Tĩnh Hải quân), Ngô Quyền đã trực tiếp đứng lên xử lý nội phản và đón đánh quân xâm lược, biến cuộc khủng hoảng năm 938 thành đòn quyết định kết thúc hoàn toàn thời kỳ Bắc thuộc.',
        ],
      },
      {
        key: 'actors',
        title: '5. Sự tiến hóa của lực lượng lãnh đạo đấu tranh qua các thế kỷ',
        paragraphs: [
          'Một quy luật lịch sử đặc sắc của thời Bắc thuộc là sự chuyển đổi của tầng lớp lãnh đạo các cuộc khởi nghĩa, phản ánh sự trưởng thành của cấu trúc xã hội Việt Nam. Ở giai đoạn đầu (thế kỷ I), ngọn cờ đấu tranh thuộc về tầng lớp quý tộc cổ truyền là các Lạc tướng bản địa (tiêu biểu là Hai Bà Trưng) nhằm bảo vệ tập quán và quyền tự trị vốn có từ thời Âu Lạc.',
          'Từ thế kỷ III đến thế kỷ VIII, khi chế độ Lạc tướng đã bị giải thể, phong trào kháng cự nảy sinh trực tiếp từ các thủ lĩnh địa phương và tầng lớp hào trưởng mới giàu uy tín trong cộng đồng làng xã — từ Bà Triệu ở Cửu Chân (248), Lý Bí (542) với tầng lớp sĩ tộc bản địa Việt hóa, đến Mai Thúc Loan xuất thân lao động ở Hoan Châu (722) và Phùng Hưng ở Đường Lâm (cuối thế kỷ VIII). Đến đầu thế kỷ X, tầng lớp hào trưởng đại diện bởi họ Khúc, Dương Đình Nghệ và Ngô Quyền không chỉ có uy tín dân chúng mà còn am hiểu sâu sắc cơ chế hành chính, thuế khóa, ngoại giao và nghệ thuật tác chiến chính quy của thời đại, đủ sức thiết lập và bảo vệ một nhà nước độc lập bền vững.',
        ],
      },
      {
        key: 'chronology',
        title: '6. Diễn trình các mốc lịch sử trọng yếu (179 TCN – 938)',
        paragraphs: [
          'Bắc thuộc lần thứ nhất và Khởi nghĩa Hai Bà Trưng (179 TCN – năm 43): Nhà Triệu (179–111 TCN) rồi nhà Tây Hán (111 TCN – đầu CN) chủ yếu cai trị gián tiếp qua các Lạc tướng. Khi nhà Đông Hán siết chặt đồng hóa và thuế khóa, Hai Bà Trưng phát động khởi nghĩa mùa xuân năm 40, giải phóng 65 thành trì và dựng chính quyền tự chủ tại Mê Linh trong ba năm trước khi bị Mã Viện đánh bại năm 43.',
          'Bắc thuộc lần thứ hai và Nhà nước Vạn Xuân (43 – 602): Nhà Hán – Ngô – Tấn – Nam triều thực thi trực trị và đồng hóa gay gắt. Các cuộc khởi nghĩa nổ ra liên tiếp: Bà Triệu (248) ở Cửu Chân, và đỉnh cao là Lý Bí đánh đuổi quân Lương năm 542, lập nước Vạn Xuân năm 544. Sau khi Lý Nam Đế mất, Triệu Quang Phục dùng chiến tranh du kích ở đầm Dạ Trạch đánh bại quân Lương (550), giữ nền độc lập đến đời Lý Phật Tử (năm 602 mới bị nhà Tùy chinh phục).',
          'Bắc thuộc lần thứ ba thời Tùy – Đường (602 – 905): Nhà Đường đổi Giao Châu thành An Nam Đô hộ phủ (679), tăng cường khai thác kinh tế và xây đắp thành Đại La. Nhân dân liên tục nổi dậy với cuộc khởi nghĩa Lý Tự Tiên – Đinh Kiến (687), Mai Thúc Loan xưng Mai Hắc Đế liên kết với Lâm Ấp – Chân Lạp (722), Phùng Hưng hiệu Bố Cái Đại Vương chiếm phủ thành Tống Bình (cuối thế kỷ VIII) và Dương Thanh (819).',
          'Thời kỳ Tự chủ và Chiến thắng Bạch Đằng (905 – 938): Khúc Thừa Dụ giành quyền tự chủ (905), Khúc Hạo cải cách nội chính (907–917), Dương Đình Nghệ đánh đuổi quân Nam Hán lần thứ nhất (931). Cuối năm 938, trước cuộc xâm lược lần thứ hai của Nam Hán do Lưu Hoằng Tháo chỉ huy theo đường sông Bạch Đằng, Ngô Quyền cho đóng hàng nghìn cọc gỗ đầu bịt sắt nhọn ngầm dưới lòng sông, dùng thuyền nhẹ nhử hạm đội địch tiến sâu khi nước triều dâng rồi tổng phản công khi triều rút. Chiến thuyền Nam Hán mắc cạn, vỡ đắm tan tành, Lưu Hoằng Tháo tử trận. Đầu năm 939, Ngô Quyền xưng Vương, định đô Cổ Loa.',
        ],
        keyPoints: [
          'Năm 40–43: Khởi nghĩa Hai Bà Trưng — cuộc tổng khởi nghĩa toàn dân đầu tiên.',
          'Năm 544–602: Nước Vạn Xuân (Tiền Lý) — lần đầu xưng Hoàng đế, lập quốc hiệu và niên hiệu riêng.',
          'Năm 905–937: Thời kỳ tự chủ họ Khúc và Dương Đình Nghệ — chuyển hóa từ tự trị sang làm chủ thực sự.',
          'Cuối năm 938: Trận quyết chiến Bạch Đằng — đánh dấu chấm hết của hơn một thiên niên kỷ Bắc thuộc.',
        ],
      },
      {
        key: 'analysis',
        title: '7. Phân tích chuyên sâu: Vì sao người Việt không bị đồng hóa và bí mật của Chiến thắng 938?',
        paragraphs: [
          'Câu hỏi lớn nhất của lịch sử Việt Nam cổ trung đại là: tại sao trải qua hơn một nghìn năm bị sáp nhập vào những đế chế hùng mạnh nhất Đông Á, người Việt vẫn không bị Hán hóa hoàn toàn? Giới sử học và nhân học chỉ ra ba cơ chế bảo vệ cốt lõi. Thứ nhất là thiết chế làng xã (công xã nông thôn): bộ máy cai trị phương Bắc thực chất chỉ vươn tới cấp châu, quận và huyện; phía sau lũy tre làng, nông dân Việt vẫn sống theo luật tục bản địa, sở hữu ruộng công và duy trì quan hệ huyết thống – láng giềng chặt chẽ. Thứ hai là sức sống của tiếng Việt cổ (nhánh Việt – Mường): dù tiếp nhận khối lượng lớn từ vựng Hán – Việt để làm giàu khái niệm hành chính và học thuật, ngữ pháp cốt lõi và hệ thống từ cơ bản của tiếng Việt vẫn được giữ nguyên trong đời sống thường nhật, đặc biệt qua vai trò của người phụ nữ trong gia đình.',
          'Thứ ba là khả năng "tiếp biến chọn lọc" thay vì đóng cửa cực đoan: người Việt tiếp thu kỹ thuật rèn sắt, thủy lợi, làm giấy, chế tác gốm men, chữ Hán và đặc biệt là Phật giáo (du nhập trực tiếp cả bằng đường biển từ Ấn Độ qua trung tâm Luy Lâu lẫn đường bộ từ Trung Hoa). Phật giáo sớm hòa quyện với tín ngưỡng thờ Tứ Pháp (Mây, Mưa, Sấm, Chớp) bản địa, tạo ra một hệ tư tưởng nhân bản đối trọng mềm dẻo với hệ tư tưởng đế chế phương Bắc.',
          'Trên phương diện quân sự, Chiến thắng Bạch Đằng năm 938 là đỉnh cao tổng hợp của trí tuệ và thực lực tích lũy suốt thời tự chủ. Ngô Quyền đã đọc vị hoàn hảo cả địch lẫn địa hình: ông biết thủy quân Nam Hán chỉ mạnh ở chiến thuyền lớn đi theo đường thủy từ Quảng Châu tiến thẳng vào cửa sông Bạch Đằng, và sẽ trở nên vô dụng nếu mất sức cơ động khi thủy triều vùng vịnh Bắc Bộ rút mạnh (biên độ lên xuống có thể đạt 2–3 mét). Trận địa cọc ngầm không phải là một "mưu mẹo tình cờ", mà là một kế hoạch tác chiến hiệp đồng phức tạp giữa công binh đóng cọc, đội thuyền nhẹ nhử địch căn chuẩn từng khắc thủy triều và lực lượng phục kích hai bên bờ.',
        ],
      },
      {
        key: 'outcomes',
        title: '8. Kết quả trực tiếp của Chiến thắng Bạch Đằng 938',
        paragraphs: [
          'Thất bại thảm hại trên sông Bạch Đằng khiến vua Nam Hán Lưu Cung phải vĩnh viễn từ bỏ tham vọng chiếm lại Giao Châu. Về mặt đối nội, chiến thắng mang lại cho Ngô Quyền uy tín tuyệt đối để thực hiện bước đi mang tính tuyên ngôn vào mùa xuân năm 939: bãi bỏ hoàn toàn chức danh "Tiết độ sứ" vốn còn mang dấu vết phụ thuộc danh nghĩa vào hệ thống quan chế phương Bắc, chính thức xưng Vương và lập triều đình riêng tại Cổ Loa.',
          'Tuy nhiên, thực tế hậu Bắc thuộc cũng để lại một di sản xã hội phức tạp: suốt nhiều thế kỷ, các dòng họ hào trưởng địa phương đã quen với thế lực tự chủ ở từng vùng (châu, đạo). Khi Ngô Quyền qua đời sớm năm 944 sau chỉ 6 năm trị vì, bộ máy trung ương non trẻ nhà Ngô chưa đủ thời gian để tích hợp hết các thế lực hào trưởng ấy, dẫn tới cuộc khủng hoảng phân liệt Loạn 12 sứ quân hai thập kỷ sau đó.',
        ],
      },
      {
        key: 'long_term_impact',
        title: '9. Tác động dài hạn lên diện mạo quốc gia Đại Việt',
        paragraphs: [
          'Hơn một nghìn năm Bắc thuộc để lại một nghịch lý lịch sử sâu sắc: nó là thời kỳ đau thương của ách đô hộ, nhưng cũng là giai đoạn người Việt chuyển từ một cộng đồng sơ sử Đông Sơn thành một dân tộc có đầy đủ năng lực tổ chức nhà nước phong kiến độc lập. Khi bước vào thế kỷ X, người Việt đã có trong tay hệ thống đê điều sông Hồng được mở rộng, kỹ thuật canh tác hai vụ lúa, tầng lớp trí thức thông thạo chữ Hán và văn hóa Phật giáo – Nho giáo, cùng kinh nghiệm tác chiến quy mô lớn.',
          'Chiến thắng Bạch Đằng năm 938 đồng thời khai sinh một "khuôn mẫu chiến lược" cho lịch sử giữ nước Việt Nam: nắm chắc quy luật tự nhiên (sông nước, thủy triều, địa hình), chuyển thế yếu thành thế mạnh, đánh trận quyết chiến chiến lược để bẻ gãy ý chí xâm lược của đối phương. Chính trên dòng sông Bạch Đằng lịch sử này, Lê Hoàn (981) và Trần Quốc Tuấn (1288) sẽ tiếp tục lặp lại những chiến công lẫy lừng ở các thế kỷ sau.',
        ],
      },
      {
        key: 'significance',
        title: '10. Ý nghĩa lịch sử',
        paragraphs: [
          'Chiến thắng Bạch Đằng năm 938 là một trong những mốc son vĩ đại nhất của toàn bộ lịch sử Việt Nam. Như sử thần Ngô Sĩ Liên nhận định trong Đại Việt sử ký toàn thư, Ngô Quyền là người đã "khôi phục lại quốc thống", mở ra kỷ nguyên độc lập lâu dài hơn chín thế kỷ liên tục (chỉ gián đoạn ngắn ngủi 20 năm Minh thuộc 1407–1427) cho đến khi thực dân Pháp nổ súng xâm lược năm 1858. Một dân tộc bị đô hộ hơn một thiên niên kỷ mà vẫn giữ được tiếng nói và giành lại độc lập hoàn toàn là một hiện tượng hiếm có trong lịch sử thế giới cổ trung đại.',
        ],
      },
      {
        key: 'debates',
        title: '11. Những tranh luận sử học còn mở',
        paragraphs: [
          'Thứ nhất, đánh giá lại thời kỳ Sĩ Nhiếp (cuối thế kỷ II – đầu thế kỷ III): Trong sử cũ, Sĩ Nhiếp được tôn xưng là "Nam Giao học tổ" vì giữ yên bờ cõi Giao Châu giữa loạn Tam Quốc và mở mang Nho học; tuy nhiên giới sử học hiện đại tranh luận sâu sắc về bản chất hai mặt của ông — vừa là đại diện tầng lớp hào tộc Hán hóa có công duy trì ổn định và giao lưu học thuật, vừa là một thế lực cát cứ phục vụ lợi ích thống trị của nhà Đông Ngô.',
          'Thứ hai, vị trí chính xác của bãi cọc Bạch Đằng năm 938: Khác với các bãi cọc Bạch Đằng năm 1288 đã được khai quật khảo cổ rộng rãi (như bãi cọc Yên Giang, Đồng Vạn Muối, Cao Quỳ), dấu tích vật chất trực tiếp thuộc tầng địa tầng năm 938 vẫn chưa tìm thấy hiện vật cọc khẳng định tuyệt đối bằng định tuổi C14; các nhà sử học và khảo cổ học vẫn tiếp tục khảo sát khu vực cửa Nam Triệu và lòng sông Bạch Đằng cổ để xác định tọa độ chính xác nhất của trận chiến.',
          'Thứ ba, bản chất của khái niệm "Bắc thuộc" dưới góc nhìn khu vực học: Nhiều công trình gần đây bổ sung góc nhìn đa chiều về sự giao thương sôi động ở Giao Châu trong mạng lưới Biển Đông và vai trò song hành của vương quốc Lâm Ấp – Champa ở phía Nam và Phù Nam ở đồng bằng sông Cửu Long trong cùng thiên niên kỷ đầu Công nguyên, giúp lịch sử Việt Nam thời kỳ này không bị thu hẹp chỉ trong quan hệ song phương với Trung Hoa.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Phân biệt chứng cứ khảo cổ trận Bạch Đằng 938 và 1288',
          body: 'Các bãi cọc gỗ đang trưng bày tại Quảng Ninh và Hải Phòng hiện được xác định bằng phương pháp phóng xạ thuộc trận Bạch Đằng năm 1288 thời Trần. Sự kiện đóng cọc bịt sắt năm 938 của Ngô Quyền được xác thực chắc chắn qua chính sử (Đại Việt sử ký toàn thư, Tư trị thông giám), song vị trí cụ thể trên lòng sông cổ vẫn đang được nghiên cứu khảo cổ học bổ sung.',
        },
      },
    ],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg', 'src-tapchi-ncls'],
    figureIds: ['fig-hai-ba-trung', 'fig-ba-trieu', 'fig-ly-bi', 'fig-khuc-thua-du', 'fig-ngo-quyen'],
    eventIds: [
      'evt-trieu-da-bac-thuoc',
      'evt-khoi-nghia-hai-ba-trung',
      'evt-khoi-nghia-ba-trieu',
      'evt-nha-nuoc-van-xuan',
      'evt-khuc-thua-du-905',
      'evt-chien-thang-bach-dang-938',
    ],
    relatedArticleIds: ['art-ch-02', 'art-ch-04'],
  },
  {
    id: 'art-ch-04',
    slug: 'ngo-dinh-tien-le-va-qua-trinh-thong-nhat-quoc-gia',
    periodId: 'ch-04',
    title: 'Từ Loạn 12 sứ quân đến Nhà Đinh và Nhà Tiền Lê: Củng cố Nhà nước Quân chủ Độc lập',
    subtitle:
      'Quá trình vượt qua khủng hoảng cát cứ hậu Bắc thuộc, kiến tạo quốc hiệu Đại Cồ Việt tại kinh đô Hoa Lư và bảo vệ chủ quyền trước thử thách đầu tiên từ nhà Tống',
    timeframe: 'Năm 939 – năm 1009',
    location: 'Cổ Loa, vùng đồng bằng Bắc Bộ, kinh đô Hoa Lư (Ninh Bình), Bạch Đằng và Chi Lăng',
    domains: ['Chính trị & Nhà nước', 'Quân sự & Bảo vệ lãnh thổ', 'Kinh tế & Thương mại', 'Ngoại giao & Hội nhập'],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    verificationNote:
      'Dữ kiện lịch sử cơ bản về nhà Ngô, Loạn 12 sứ quân, nhà Đinh và nhà Tiền Lê được ghi chép chi tiết trong phần Bản kỷ Đại Việt sử ký toàn thư, Khâm định Việt sử Thông giám cương mục và đối chiếu được với Tống sử. Các đánh giá đạo đức trung đại đối với việc chuyển giao quyền lực năm 980 được phân tích tách bạch với nhận định sử học hiện đại.',
    readingTimeMinutes: 13,
    wordCount: 2950,
    updatedAt: '2026-12-07',
    abstract:
      'Bảy thập kỷ từ năm 939 đến năm 1009 là giai đoạn "tạo khung xương" đầy sóng gió cho nhà nước Việt Nam độc lập. Bài viết giải mã nguyên nhân sâu xa dẫn tới Loạn 12 sứ quân sau cái chết của Ngô Quyền, phân tích chiến lược thống nhất và xây dựng thiết chế đế chế sơ khai của Đinh Bộ Lĩnh tại Hoa Lư, cùng bản lĩnh chính trị – quân sự của Lê Hoàn trong cuộc kháng chiến chống Tống năm 981 và nghệ thuật bang giao giữ nước.',
    archivalPlate: {
      catalogCode: 'VH-CH04-HL968',
      title: 'Kinh đô Hoa Lư và Đồng tiền "Thái Bình hưng bảo" thời Đại Cồ Việt',
      eraLabel: 'Nhà Đinh – Nhà Tiền Lê · Thế kỷ X (968–1009)',
      locationLabel: 'Cố đô Hoa Lư, tỉnh Ninh Bình · Hiện vật lưu giữ tại Bảo tàng Lịch sử Quốc gia',
      caption:
        'Sự kết hợp giữa địa thế thung lũng núi đá vôi phòng thủ tự nhiên tại Hoa Lư với việc phát hành đồng tiền đúc riêng đầu tiên của nhà nước độc lập (Thái Bình hưng bảo) phản ánh rõ hai nhiệm vụ tối thượng của thế kỷ X: giữ vững chủ quyền và xác lập nền tài chính tự chủ.',
      attributionNote:
        'Trình bày thư mục lịch sử dựa trên tư liệu khảo cổ cố đô Hoa Lư, Bảo tàng Lịch sử Quốc gia và Đại Việt sử ký toàn thư.',
      motif: 'imperial-seal',
    },
    sections: [
      {
        key: 'overview',
        title: '1. Tổng quan: Thế kỷ X — Phòng thí nghiệm của nhà nước độc lập',
        paragraphs: [
          'Giành được độc lập trên chiến trường năm 938 mới chỉ là một nửa chặng đường; nửa khó khăn không kém là trả lời câu hỏi: làm thế nào để xây dựng một nhà nước thống nhất, đủ sức dẹp yên xu hướng phân liệt địa phương bên trong và đứng vững trước sức ép từ một triều đại trung ương tập quyền mới đang trỗi dậy ở Trung Hoa (nhà Bắc Tống, thành lập năm 960)? Toàn bộ thế kỷ X dưới ba triều đại kế tiếp nhau — Ngô (939–965), Đinh (968–980) và Tiền Lê (980–1009) — chính là câu trả lời từng bước cho bài toán sinh tử đó.',
          'Từ mô hình vương quốc còn mang đậm tính chuyển tiếp của Ngô Quyền tại Cổ Loa, đến nhà nước quân chủ xưng Hoàng đế đầu tiên mang quốc hiệu Đại Cồ Việt của Đinh Bộ Lĩnh tại Hoa Lư, rồi đến cuộc thử lửa chống quân Tống và bước mở rộng quản trị hành chính – giao thông của Lê Hoàn, thế kỷ X đã hoàn tất nhiệm vụ lịch sử bản lề: chuyển hóa chủ quyền giành được bằng gươm giáo thành một thực thể quốc gia có thiết chế, luật pháp, tiền tệ và địa vị bang giao được thừa nhận.',
        ],
      },
      {
        key: 'context',
        title: '2. Bối cảnh nội tại và biến động khu vực Đông Á thế kỷ X',
        paragraphs: [
          'Ở bên trong, sau hơn một nghìn năm Bắc thuộc, cấu trúc kinh tế – xã hội đồng bằng Bắc Bộ và Bắc Trung Bộ vẫn mang tính phân mảnh rõ rệt. Trong giai đoạn suy tàn của nhà Đường, nhiều gia tộc hào trưởng giàu có ở các châu, huyện đã tự xây dựng lực lượng vũ trang, kho tàng và cơ sở kinh tế riêng. Khi quyền lực trung ương ở Cổ Loa mạnh (dưới thời Ngô Quyền), các hào trưởng quy phục; nhưng ngay khi triều đình trung ương suy yếu, xu hướng cát cứ lập tức trỗi dậy.',
          'Ở bên ngoài, bức tranh địa – chính trị Trung Hoa thay đổi hoàn toàn trong thập niên 960–970. Thời kỳ Ngũ Đại Thập Quốc phân liệt chấm dứt khi Triệu Khuông Dẫn lập ra nhà Bắc Tống (960) và lần lượt tiêu diệt các nước nhỏ ở phía Nam, trong đó có nước Nam Hán (bị diệt năm 971). Lần đầu tiên kể từ khi nhà Đường sụp đổ, một đế chế thống nhất hùng mạnh lại áp sát ngay biên giới phía Bắc nước Việt, biến nguy cơ tái xâm lược thành mối đe dọa hiện hữu từng ngày.',
        ],
      },
      {
        key: 'deep_causes',
        title: '3. Nguyên nhân sâu xa của Loạn 12 sứ quân và nhu cầu tập quyền',
        paragraphs: [
          'Loạn 12 sứ quân (bùng phát mạnh giai đoạn 965–967) không đơn thuần là sự tranh giành quyền lực cá nhân hay hậu quả từ việc Dương Tam Kha cướp ngôi nhà Ngô năm 944. Ở tầng sâu cấu trúc, đây là cuộc khủng hoảng tất yếu của giai đoạn chuyển tiếp từ xã hội phân quyền kiểu hào trưởng – phiên trấn cuối thời Đường sang một nhà nước quân chủ trung ương tập quyền thống nhất.',
          'Nền kinh tế nông nghiệp tiểu nông phân tán theo từng vùng đồng bằng, trung du và ven biển khiến mỗi sứ quân (như Kiều Công Hãn ở Phong Châu, Trần Lãm ở Bố Hải Khẩu, Ngô Nhật Khánh ở Đường Lâm, Đỗ Cảnh Thạc ở Đỗ Động Giang…) đều có đủ nguồn lực tại chỗ để tự trị. Tuy nhiên, tình trạng cát cứ lại đi ngược hoàn toàn với hai lợi ích sống còn của đại đa số dân chúng: nhu cầu hòa bình để cày cấy – trị thủy hệ thống đê sông Hồng và nhu cầu tập hợp sức mạnh toàn dân để ngăn chặn họa xâm lăng từ nhà Bắc Tống. Chính mâu thuẫn này tạo ra "khát vọng thống nhất" rộng lớn trong xã hội — hậu thuẫn vô hình cho người đủ bản lĩnh dẹp loạn.',
        ],
      },
      {
        key: 'direct_causes',
        title: '4. Những biến cố trực tiếp định hình nhà Đinh và nhà Tiền Lê',
        paragraphs: [
          'Năm 965, Nam Tấn Vương Ngô Xương Văn tử trận khi đi đánh dẹp địa phương; triều đình nhà Ngô sụp đổ hoàn toàn và 12 sứ quân công khai chia cắt giang sơn. Trong bối cảnh đó, Đinh Bộ Lĩnh — người đã xây dựng căn cứ vững chắc ở thung lũng đá vôi Hoa Lư và liên minh với sứ quân mạnh Trần Lãm — đã kết hợp nhuần nhuyễn giữa liên kết chính trị, chiêu hàng và tấn công quân sự dứt khoát để lần lượt thu phục toàn bộ các sứ quân trong vòng hai năm (966–967), lập ra triều Đinh năm 968.',
          'Mười một năm sau, vào cuối năm 979, biến cố cung đình bất ngờ xảy ra khi Đinh Tiên Hoàng và con trưởng Đinh Liễn bị Đỗ Thích sát hại. Ngôi báu rơi vào tay vị vua nhỏ Đinh Toàn mới 6 tuổi, nội bộ đại thần chia rẽ (Nguyễn Bặc, Đinh Điền nổi binh phản đối nhiếp chính Lê Hoàn). Nắm bắt cuộc khủng hoảng ấy, nhà Tống lập tức điều đại quân do Hầu Nhân Bảo chỉ huy tiến xuống biên giới năm 980. Trước nguy cơ mất nước nhãn tiền, giới quân sự đồng loạt suy tôn Thập đạo Tướng quân Lê Hoàn và Thái hậu Dương Vân Nga trao áo long bào nhường ngôi, khai sinh triều Tiền Lê để kịp thời tổ chức kháng chiến.',
        ],
      },
      {
        key: 'actors',
        title: '5. Chân dung các nhân vật và lực lượng xã hội tiêu biểu',
        paragraphs: [
          'Đinh Bộ Lĩnh đại diện cho mẫu hình thủ lĩnh quân sự – chính trị quyết đoán của buổi đầu dựng nước: mạnh tay trấn áp cát cứ nhưng lại rất sáng suốt trong việc thiết lập các biểu tượng chủ quyền cao nhất và mở đường hòa hiếu với nhà Tống (cử con trưởng Đinh Liễn đi sứ năm 972). Lê Hoàn là nhà quân sự thực tiễn xuất chúng và nhà quản trị năng động: ông không chỉ thắng quân Tống trên chiến trường mà còn sớm nhìn ra vai trò của nông nghiệp, giao thông thủy bộ và thương mại trong việc nuôi dưỡng một quốc gia độc lập.',
          'Một nhân tố xã hội rất đáng chú ý ở thế kỷ X là tầng lớp tăng lữ Phật giáo (như Tăng thống Ngô Chân Lưu tức Khuông Việt Đại sư, Thiền sư Đỗ Pháp Thuận). Do giới Nho sĩ bản địa thời kỳ này còn rất mỏng sau thời Bắc thuộc, các nhà sư thông thạo chữ Hán, văn hóa và ngoại giao đã đảm nhận vai trò cố vấn chính trị hàng đầu, trực tiếp soạn thảo quốc thư và tiếp đón sứ thần nhà Tống, tạo nên nét đặc thù của chính trị Đại Cồ Việt.',
        ],
      },
      {
        key: 'chronology',
        title: '6. Diễn trình lịch sử thế kỷ X (939–1009)',
        paragraphs: [
          '939 – 965 (Nhà Ngô và khủng hoảng phân liệt): Ngô Quyền xưng Vương đóng đô Cổ Loa (939–944). Sau khi ông mất, Dương Tam Kha đoạt quyền (944–950); hai con Ngô Quyền là Ngô Xương Ngập và Ngô Xương Văn giành lại ngôi nhưng quyền lực trung ương suy yếu dần cho tới năm 965 thì bùng phát Loạn 12 sứ quân.',
          '968 – 979 (Nhà Đinh lập nước Đại Cồ Việt): Đinh Bộ Lĩnh thống nhất đất nước, lên ngôi Hoàng đế (968), đặt quốc hiệu Đại Cồ Việt, định đô Hoa Lư. Năm 970 đặt niên hiệu Thái Bình và đúc tiền Thái Bình hưng bảo; năm 971 quy định phẩm cấp quan văn võ và đạo sĩ, tăng lữ; năm 974 tổ chức quân đội thành 10 đạo; thiết lập bang giao hòa bình với nhà Tống.',
          '980 – 981 (Nhà Tiền Lê và kháng chiến chống Tống lần thứ nhất): Lê Hoàn lên ngôi năm 980, đặt niên hiệu Thiên Phúc. Mùa xuân năm 981, đại quân Tống tiến sang theo hai đường thủy (sông Bạch Đằng) và bộ (Lạng Sơn – Chi Lăng). Lê Hoàn đích thân chỉ huy đóng cọc trên sông Bạch Đằng chặn thủy quân và phục kích tiêu diệt chủ lực bộ binh địch, chém tướng Hầu Nhân Bảo, buộc quân Tống phải rút lui toàn bộ.',
          '982 – 1009 (Củng cố quốc gia và chuyển giao sang nhà Lý): Lê Đại Hành chủ động thiết lập lại hòa hiếu với nhà Tống (được phong Giao Chỉ Quận vương, rồi Nam Bình Vương), bình định biên giới phía Nam (982), tổ chức lễ cày tịch điền (987), đào kênh Nhà Lê nối Thanh – Nghệ để phát triển giao thông. Sau khi ông mất (1005), nội chiến tranh ngôi giữa các hoàng tử và thời trị vì ngắn ngủi nhiều biến cố của Lê Long Đĩnh (1005–1009) khép lại nhà Tiền Lê, mở đường cho cuộc chuyển giao ôn hòa sang triều Lý.',
        ],
        keyPoints: [
          '968: Đinh Bộ Lĩnh xưng Hoàng đế, lập quốc hiệu Đại Cồ Việt và định đô Hoa Lư.',
          '970: Đúc tiền Thái Bình hưng bảo — đồng tiền độc lập đầu tiên của nước Việt.',
          '980–981: Lê Hoàn nhận ngôi cứu nước, đánh tan cuộc xâm lược đầu tiên của nhà Tống.',
          '987–1005: Cải cách hành chính lộ – phủ – châu, lễ cày tịch điền, đào kênh và củng cố biên cương.',
        ],
      },
      {
        key: 'analysis',
        title: '7. Phân tích chuyên sâu: Thiết chế Hoa Lư và Nghệ thuật cân bằng quyền lực',
        paragraphs: [
          'Việc Đinh Bộ Lĩnh và Lê Hoàn chọn Hoa Lư làm kinh đô thay vì Cổ Loa hay Đại La không phải là sự bảo thủ vùng miền, mà là một lựa chọn địa – quân sự cực kỳ tỉnh táo trong bối cảnh thế kỷ X. Bao bọc bởi hàng loạt dãy núi đá vôi dựng đứng như tường thành tự nhiên, xen kẽ thung lũng trũng và sông Hoàng Long thông ra biển, Hoa Lư cho phép một nhà nước mới thành lập có thể xây dựng pháo đài phòng thủ kiên cố với chi phí huy động lao động thấp nhất, vừa dễ kiểm soát đồng bằng Bắc Bộ vừa nối thông xuống căn cứ hậu phương Thanh – Nghệ.',
          'Trên bình diện thể chế, triều Đinh và Tiền Lê đã sáng lập một nguyên lý địa – chính trị kinh điển chi phối toàn bộ lịch sử ngoại giao Việt Nam suốt chín thế kỷ sau: "trong xưng Đế, ngoài nhận phong Vương". Trong nội bộ Đại Cồ Việt, Đinh Bộ Lĩnh và Lê Hoàn kiên quyết xưng Hoàng đế, đặt niên hiệu riêng, đúc tiền riêng để khẳng định chủ quyền ngang hàng với Thiên tử Trung Hoa. Nhưng trong quan hệ bang giao chính thức với nhà Tống, họ sẵn sàng cử sứ thần sang cầu hòa, nhận tước phong "Giao Chỉ Quận vương" hay "Nam Bình Vương" nhằm giữ thể diện cho triều đình phương Bắc, đổi lấy sự công nhận thực tế về đường biên giới và nền hòa bình lâu dài.',
          'Bên cạnh đó, bộ máy nhà nước thế kỷ X mang rõ đặc trưng "quân trị kết hợp pháp trị nghiêm khắc" (như hình phạt vạc dầu, chuồng hổ thời Đinh được chép trong sử cũ). Sự cứng rắn ấy phản ánh thực tế rằng trong một xã hội vừa thoát khỏi nội chiến cát cứ, quyền uy trung ương cần được khẳng định tuyệt đối để ngăn chặn sự tái diễn của các sứ quân; chỉ đến thế kỷ XI thời Lý, khi nền thống nhất đã ăn sâu, mô hình nhà nước mới có điều kiện chuyển mạnh sang hướng văn trị và khoan hòa.',
        ],
      },
      {
        key: 'outcomes',
        title: '8. Kết quả lịch sử của thời kỳ Ngô – Đinh – Tiền Lê',
        paragraphs: [
          'Thành quả lớn nhất của ba triều đại thế kỷ X là hoàn tất quá trình hợp nhất lãnh thổ và khẳng định tính bất khả đảo ngược của nền độc lập Việt Nam. Sau thất bại năm 981, nhà Bắc Tống nhận ra rằng vùng đất từng là An Nam Đô hộ phủ nay đã trở thành một quốc gia thống nhất có quân đội chính quy và năng lực tổ chức đáng gờm, không thể dễ dàng tái sáp nhập như một quận huyện nội địa.',
          'Về mặt kinh tế – xã hội, các chính sách khuyến nông, đúc tiền tệ riêng, đắp đường và đào kênh thời Đinh – Tiền Lê đã tạo ra nhịp sống sản xuất ổn định đầu tiên sau hàng thế kỷ chiến tranh và biến động, từng bước hình thành thị trường nội địa và tầng lớp quan lại hành chính chuyên trách thay thế dần các thủ lĩnh quân sự địa phương.',
        ],
      },
      {
        key: 'long_term_impact',
        title: '9. Tác động dài hạn đối với tiến trình phát triển Đại Việt',
        paragraphs: [
          'Không có thế kỷ X của nhà Đinh và nhà Tiền Lê thì không thể có bước nhảy vọt của thời đại Lý – Trần ở thế kỷ XI–XIII. Nếu Đinh Bộ Lĩnh đặt viên gạch đầu tiên cho danh vị Đế quốc phương Nam và quốc hiệu Đại Cồ Việt, còn Lê Hoàn chứng minh khả năng đánh thắng một triều đại thống nhất hùng mạnh của Trung Hoa và mở rộng quyền quản lý thực tế xuống phía Nam, thì chính những nền móng vật chất và an ninh đó đã cho phép Lý Công Uẩn tự tin rời khỏi "chiếc khiên đá vôi" Hoa Lư để tiến ra trung tâm đồng bằng Thăng Long năm 1010.',
          'Hơn thế nữa, mô thức chuyển giao quyền lực giữa các triều đại thời kỳ này (nhờ vai trò đồng thuận của giới quân sự, triều thần và tầng lớp tăng lữ) đã hạn chế phần nào cảnh nội chiến tàn phá quy mô lớn khi thay triều đổi đại vào năm 980 và năm 1009.',
        ],
      },
      {
        key: 'significance',
        title: '10. Ý nghĩa lịch sử',
        paragraphs: [
          'Giai đoạn Ngô – Đinh – Tiền Lê chứng minh một chân lý quan trọng của lịch sử kiến quốc: độc lập chỉ bền vững khi đi kèm với thống nhất nội bộ và năng lực quản trị quốc gia. Việc các thế hệ thế kỷ X tự đặt quốc hiệu Đại Cồ Việt ("nước Việt rộng lớn"), đúc đồng tiền đầu tiên và bảo vệ thành công bờ cõi trước nhà Tống đã định hình vĩnh viễn vị thế một quốc gia độc lập có chủ quyền trên bản đồ chính trị Đông Á.',
        ],
      },
      {
        key: 'debates',
        title: '11. Các tranh luận sử học đáng chú ý',
        paragraphs: [
          'Đánh giá về Thái hậu Dương Vân Nga và cuộc chuyển giao ngôi báu năm 980: Các sử gia Nho giáo trung đại như Ngô Sĩ Liên (thế kỷ XV) và sử thần triều Nguyễn (thế kỷ XIX) chịu ảnh hưởng chuẩn mực "tam cương, trung quân" đã chỉ trích gay gắt việc Dương Vân Nga nhường ngôi nhà Đinh cho Lê Hoàn rồi trở thành một trong năm Hoàng hậu của ông. Ngược lại, sử học hiện đại từ thế kỷ XX đến nay nhìn nhận sự kiện trong bối cảnh sống còn của quốc gia năm 980: nếu giữ ngôi cho một ấu chúa 6 tuổi giữa lúc quân Tống áp sát, Đại Cồ Việt có nguy cơ mất độc lập; vì thế hành động của Dương Vân Nga và triều thần thể hiện bản lĩnh đặt vận mệnh dân tộc lên trên lợi ích dòng họ.',
          'Đánh giá về nhân vật Lê Long Đĩnh (Lê Ngọa Triều, 1005–1009): Chính sử thời Lý – Lê mô tả Lê Long Đĩnh với hình ảnh tàn bạo cực đoan nhằm hợp thức hóa cuộc chuyển giao sang nhà Lý năm 1009. Một số nhà nghiên cứu hiện đại đề nghị đọc lại sử liệu một cách thận trọng hơn: bên cạnh sự khắc nghiệt và sai lầm chính trị dẫn tới mất lòng người, sử cũ vẫn ghi nhận dưới thời Lê Long Đĩnh nhà nước có một số hoạt động cải tổ quan chế, mở đường thủy bộ và thỉnh kinh Đại Tạng từ nhà Tống — cho thấy bức tranh lịch sử phức tạp hơn khuôn mẫu trắng – đen của chính sử biên niên.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Phê phán sử liệu đối với giai đoạn thay triều đổi đại',
          body: 'Trong truyền thống biên soạn quốc sử phong kiến, triều đại kế tiếp thường có xu hướng nhấn mạnh khuyết điểm của vị vua cuối triều trước để khẳng định tính "thuận thiên" của triều mới. Vì vậy, khi đọc các giai thoại về Lê Long Đĩnh hay các đánh giá đạo đức về Dương Vân Nga trong Đại Việt sử ký toàn thư, cần tách bạch giữa dữ kiện sự kiện với bình luận tư tưởng của sử thần thời sau.',
        },
      },
    ],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg', 'src-tapchi-ncls'],
    figureIds: ['fig-ngo-quyen', 'fig-dinh-bo-linh', 'fig-le-hoan'],
    eventIds: ['evt-loan-12-su-quan-nha-dinh', 'evt-tien-le-chong-tong-981'],
    relatedArticleIds: ['art-ch-03', 'art-ch-05'],
  },
  {
    id: 'art-ch-05',
    slug: 'nha-ly-nha-tran-va-ba-lan-khang-chien-chong-nguyen-mong',
    periodId: 'ch-05',
    title: 'Thời đại Lý – Trần: Dời đô Thăng Long, Kiến thiết Quốc gia và Ba lần Kháng chiến chống Nguyên – Mông (1258–1288)',
    subtitle:
      'Bốn thế kỷ rực rỡ nhất của nền văn minh Đại Việt trung đại — từ tầm nhìn thiên niên kỷ trong Chiếu dời đô năm 1010, phòng tuyến sông Như Nguyệt đến bản anh hùng ca ba lần đánh bại đế chế Nguyên – Mông',
    timeframe: 'Năm 1009 – năm 1400',
    location: 'Kinh đô Thăng Long, phòng tuyến Như Nguyệt, Vạn Kiếp, Tây Kết, Chương Dương, Vân Đồn và sông Bạch Đằng',
    domains: [
      'Chính trị & Nhà nước',
      'Quân sự & Bảo vệ lãnh thổ',
      'Văn hóa & Tôn giáo',
      'Kinh tế & Thương mại',
      'Xã hội & Pháp luật',
    ],
    epistemicKind: 'fact',
    verificationStatus: 'verified_consensus',
    verificationNote:
      'Giai đoạn Lý – Trần có hệ thống sử liệu phong phú và độ tin cậy cao, được kiểm chứng chéo giữa Đại Việt sử ký toàn thư, Khâm định Việt sử Thông giám cương mục, Tống sử, Nguyên sử, hệ thống văn bia thời Lý – Trần và khảo cổ học Hoàng thành Thăng Long – bãi cọc Bạch Đằng.',
    readingTimeMinutes: 16,
    wordCount: 3624,
    updatedAt: '2026-12-07',
    abstract:
      'Gần bốn thế kỷ dưới hai vương triều Lý (1009–1225) và Trần (1226–1400) là kỷ nguyên phục hưng toàn diện của nền văn minh Đại Việt. Bài viết phân tích bước ngoặt địa – chính trị của Chiếu dời đô về Thăng Long (1010), tiến trình hoàn thiện pháp luật – giáo dục – kinh tế và văn hóa Tam giáo đồng nguyên, nghệ thuật quân sự chủ động của Lý Thường Kiệt (1075–1077), và phân tích sâu các nhân tố chính trị, hậu cần, chiến lược tạo nên kỳ tích ba lần đánh thắng đế chế Nguyên – Mông (1258, 1285, 1287–1288).',
    archivalPlate: {
      catalogCode: 'VH-CH05-TL1010',
      title: 'Di tích Hoàng thành Thăng Long, Kiến trúc Rồng thời Lý và Bãi cọc Bạch Đằng 1288',
      eraLabel: 'Thời đại Lý – Trần · Thế kỷ XI – XIV (1009–1400)',
      locationLabel: 'Hoàng thành Thăng Long (Hà Nội) & Chiến trường Bạch Đằng (Quảng Ninh – Hải Phòng)',
      caption:
        'Sự kết hợp giữa di sản kiến trúc – nghệ thuật tinh tế thời Lý – Trần (được khai quật quy mô lớn tại khu di sản Hoàng thành Thăng Long) với chứng tích khảo cổ bãi cọc Bạch Đằng năm 1288 phản ánh hai trụ cột của văn minh Đại Việt: sức sáng tạo văn hóa và ý chí bảo vệ độc lập.',
      attributionNote:
        'Hồ sơ thư mục tham chiếu Bảo tàng Lịch sử Quốc gia Việt Nam, Đại Việt sử ký toàn thư và bộ Lịch sử Việt Nam (Viện Sử học).',
      motif: 'dragon-scroll',
    },
    sections: [
      {
        key: 'overview',
        title: '1. Tổng quan: Kỷ nguyên định hình nền văn minh Đại Việt',
        paragraphs: [
          'Nếu thế kỷ X là giai đoạn giành và giữ nền độc lập buổi đầu, thì gần bốn thế kỷ tiếp theo dưới triều Lý (1009–1225) và triều Trần (1226–1400) là thời đại kiến thiết toàn diện một quốc gia quân chủ tập quyền thịnh trị và định hình bản sắc văn minh Đại Việt. Chính trong giai đoạn này, quốc hiệu Đại Việt được Lý Thánh Tông xác lập (1054), kinh đô Thăng Long vươn lên trở thành trung tâm chính trị – kinh tế – văn hóa bền vững, bộ luật thành văn đầu tiên (Hình thư, 1042) và hệ thống khoa cử Nho học (Văn Miếu 1070, khoa thi đầu tiên 1075, Quốc Tử Giám 1076) ra đời, cùng nghệ thuật kiến trúc, điêu khắc, gốm sứ và Thiền học đạt trình độ đỉnh cao.',
          'Song song với công cuộc xây dựng đất nước trong hòa bình là những thử thách quân sự khốc liệt chưa từng có từ bên ngoài. Đại Việt thời Lý – Trần đã lần lượt đánh bại cuộc xâm lược của đế chế Bắc Tống (1075–1077) và đặc biệt là ba cuộc xâm lược quy mô khổng lồ của đế chế Nguyên – Mông (1258, 1285, 1287–1288) — thế lực quân sự từng chinh phục phần lớn đại lục Á – Âu. Sự kết hợp giữa sức mạnh nội tại của một xã hội ổn định, thiết chế quân sự "ngụ binh ư nông" và sự cố kết giữa triều đình với nhân dân đã biến thời đại Lý – Trần thành chuẩn mực mẫu mực nhất trong lịch sử trung đại Việt Nam.',
        ],
        keyPoints: [
          '1010: Chiếu dời đô về Thăng Long chuyển thế nước từ phòng thủ sang kiến thiết phát triển.',
          '1054: Đặt quốc hiệu Đại Việt, hoàn thiện hệ thống pháp luật (Hình thư), khoa cử và đê điều.',
          '1075–1077: Lý Thường Kiệt thực thi chiến lược "Tiên phát chế nhân" và phòng tuyến sông Như Nguyệt.',
          '1258, 1285, 1287–1288: Nhà Trần ba lần chiến thắng đế chế Nguyên – Mông, đỉnh cao là Bạch Đằng 1288.',
        ],
      },
      {
        key: 'context',
        title: '2. Bối cảnh nội tại Đại Việt và cơn địa chấn Á – Âu thế kỷ XI–XIII',
        paragraphs: [
          'Đầu thế kỷ XI, Đại Cồ Việt đã trải qua hơn bảy mươi năm độc lập kể từ năm 938. Nền kinh tế nông nghiệp đồng bằng sông Hồng phục hồi mạnh mẽ, dân số gia tăng, các thế lực cát cứ địa phương cơ bản đã được giải quyết, đòi hỏi một trung tâm hành chính mới rộng mở hơn vùng thung lũng núi Hoa Lư. Cùng lúc đó, ở phương Bắc, triều Bắc Tống rơi vào thế bị các nước Liêu, Tây Hạ uy hiếp và đến giữa thế kỷ XI, phái cải cách Vương An Thạch muốn tìm một chiến thắng quân sự ở phương Nam (Đại Việt) để tăng uy thế cho triều đình và giải quyết khó khăn nội bộ.',
          'Sang thế kỷ XIII, bối cảnh địa – chính trị toàn khu vực bước vào một cơn địa chấn chưa từng có trong lịch sử nhân loại: sự trỗi dậy của đế chế Mông Cổ từ thảo nguyên Trung Á. Sau khi chinh phục Kim, Tây Hạ, Nga, Trung Á và Đông Âu, người Mông Cổ tiến xuống diệt nước Đại Lý (1253), bao vây tiêu diệt Nam Tống và lập nên nhà Nguyên (1271) dưới quyền Hốt Tất Liệt. Đối với tham vọng làm chủ toàn bộ Đông Á và Đông Nam Á của Hốt Tất Liệt, Đại Việt nằm ở vị trí bàn đạp chiến lược không thể bỏ qua để đánh thốc xuống Champa và các vương quốc hải đảo — đẩy dân tộc Việt Nam vào cuộc đối đầu chênh lệch lực lượng khắc nghiệt nhất trong thời trung đại.',
        ],
      },
      {
        key: 'deep_causes',
        title: '3. Nguyên nhân sâu xa tạo nên sức mạnh bền bỉ của thời đại Lý – Trần',
        paragraphs: [
          'Sức mạnh làm nên thịnh trị và chiến thắng của Đại Việt thời Lý – Trần không bắt nguồn từ sự ngẫu nhiên hay chỉ từ tài năng của vài cá nhân kiệt xuất, mà bén rễ trong cấu trúc kinh tế – xã hội – văn hóa đặc thù. Trước hết là chính sách "thân dân" và nền tảng kinh tế nông nghiệp ổn định: cả nhà Lý lẫn nhà Trần đều đặc biệt chú trọng công cuộc trị thủy (như đắp đê Cơ Xá năm 1108, đặt chức Hà đê sứ năm 1248 để đắp đê quai vạc dọc sông Hồng), thực hiện phép "ngụ binh ư nông" (gửi binh ở nhà nông — thời bình chia phiên về cày ruộng, thời chiến tập hợp nhanh thành đội quân tinh nhuệ có sẵn hậu cần tại chỗ).',
          'Thứ hai là bầu không khí văn hóa – tư tưởng cởi mở mang tinh thần "Tam giáo đồng nguyên" (Phật – Nho – Đạo dung hòa cùng tín ngưỡng dân gian). Thời Lý – Trần chưa rơi vào sự giáo điều, khép kín của Tống Nho cực đoan như các thế kỷ sau; tinh thần Phật giáo nhập thế (đỉnh cao là Thiền phái Trúc Lâm Yên Tử của Trần Nhân Tông) tạo ra mối quan hệ tương đối gần gũi giữa vua – quan – dân, tôn trọng vai trò của phụ nữ, nuôi dưỡng lòng tự hào dân tộc sâu sắc và ý thức chủ quyền văn hóa độc lập.',
        ],
      },
      {
        key: 'direct_causes',
        title: '4. Những quyết sách và biến cố trực tiếp định hình bốn thế kỷ',
        paragraphs: [
          'Bước ngoặt thứ nhất là cuộc chuyển giao quyền lực năm 1009 từ nhà Tiền Lê sang nhà Lý và Chiếu dời đô năm 1010. Lý Công Uẩn nhìn rõ Hoa Lư "chật hẹp, không đủ làm chỗ ở của đế vương", còn thành Đại La ở "nơi trung tâm trời đất, được thế rồng cuộn hổ ngồi… tiện hướng nhìn sông dựa núi, địa thế rộng mà bằng phẳng". Quyết định rời núi ra đồng bằng lập kinh đô Thăng Long đã mở ra không gian phát triển kinh tế, giao thông thủy bộ và quy tụ nhân tài của toàn quốc.',
          'Bước ngoặt thứ hai là sự suy thoái cuối triều Lý đầu thế kỷ XIII (nội loạn Quách Bốc, triều chính rối ren, kinh tế kiệt quệ) dẫn tới cuộc chuyển giao triều đại năm 1225–1226 do Thái sư Trần Thủ Độ đạo diễn thông qua cuộc hôn nhân giữa Lý Chiêu Hoàng và Trần Cảnh. Dù mang tính sắp đặt chính trị cứng rắn, sự ra đời của nhà Trần đã kịp thời tái lập một bộ máy trung ương kỷ luật, thiện chiến và gắn kết hoàng tộc cao độ ngay trước khi vó ngựa Mông Cổ tràn tới biên giới phía Bắc ba mươi năm sau (1258).',
        ],
      },
      {
        key: 'actors',
        title: '5. Các tầng lớp và nhân vật trung tâm',
        paragraphs: [
          'Thời Lý chứng kiến vai trò dẫn dắt của các vị minh quân và đại thần văn võ song toàn: Lý Thái Tổ mở nền Thăng Long, Lý Thái Tông – Lý Thánh Tông xây dựng pháp chế và quốc hiệu Đại Việt, Nguyên phi Ỷ Lan tài giỏi điều hành hậu phương, và Thái úy Lý Thường Kiệt là linh hồn quân sự – chính trị suốt nửa cuối thế kỷ XI. Tầng lớp tăng lữ (như Thiền sư Vạn Hạnh) cùng lớp trí thức Nho học đầu tiên (Lê Văn Thịnh) đồng hành trong bộ máy cai trị.',
          'Sang thời Trần, đặc trưng nổi bật là chế độ quý tộc tôn thất nắm giữ các vị trí trọng yếu kết hợp với cơ chế "Thái thượng hoàng" cùng trị vì để đảm bảo tính liên tục và kinh nghiệm chính trị (như Trần Thái Tông, Trần Thánh Tông, Trần Nhân Tông). Bên cạnh những trụ cột xuất chúng trong hoàng tộc như Trần Thủ Độ, Trần Quốc Tuấn (Hưng Đạo Vương), Trần Quang Khải, Trần Nhật Duật, Trần Khánh Dư, Trần Quốc Toản là những danh tướng xuất thân dân thường hoặc gia nô được trọng dụng như Phạm Ngũ Lão, Yết Kiêu, Dã Tượng — cùng lực lượng đông đảo nhất quyết định thắng lợi là hàng triệu nông dân làng xã sẵn sàng thực hiện "vườn không nhà trống" và đánh giặc ngay trên quê hương mình.',
        ],
      },
      {
        key: 'chronology',
        title: '6. Tiến trình lịch sử và các chiến dịch quân sự quyết định (1009–1400)',
        paragraphs: [
          '1009 – 1074 (Khởi lập và hoàn thiện thể chế nhà Lý): Lý Công Uẩn lên ngôi (1009), ban Chiếu dời đô về Thăng Long (1010), ban hành bộ Hình thư (1042), đổi quốc hiệu Đại Việt (1054), dựng Văn Miếu (1070) và đẩy mạnh phát triển nông nghiệp, thủ công nghiệp, Phật giáo.',
          '1075 – 1077 (Kháng chiến chống Tống thời Lý): Thấy nhà Tống tích trữ quân lương sát biên giới, cuối năm 1075 Lý Thường Kiệt và Tông Đản bất ngờ đánh phủ đầu phá hủy ba căn cứ hậu cần Ung Châu, Khâm Châu, Liêm Châu rồi chủ động rút về phòng thủ. Đầu năm 1077, 10 vạn quân Tống do Quách Quỳ chỉ huy bị chặn đứng trên phòng tuyến sông Như Nguyệt (sông Cầu); quân Lý phản công ban đêm giáng đòn quyết định rồi chủ động nghị hòa, kết thúc chiến tranh.',
          '1226 – 1258 (Lập nhà Trần và Kháng chiến chống Mông Cổ lần thứ nhất): Nhà Trần cải tổ hành chính 12 lộ, ban hành Quốc triều hình luật thời Trần, đắp đê quai vạc và mở rộng khoa cử (Tam khôi). Tháng 1/1258, 3 vạn quân Mông Cổ do Ngột Lương Hợp Thai từ Vân Nam tràn xuống. Vua Trần Thái Tông và Thái sư Trần Thủ Độ ("Đầu thần chưa rơi xuống đất, xin bệ hạ đừng lo") rút khỏi Thăng Long thực hiện "vườn không nhà trống", sau đó phản công chớp nhoáng tại Đông Bộ Đầu (29/1/1258), quét sạch quân Mông Cổ khỏi bờ cõi chỉ sau khoảng nửa tháng.',
          '1285 (Kháng chiến chống Nguyên – Mông lần thứ hai): Sau Hội nghị Bình Than (1282) và Hội nghị Diên Hồng (1284), quân dân Đại Việt đối mặt với khoảng 50 vạn quân Nguyên do Thoát Hoan và Toa Đô đánh kẹp từ hai đầu Bắc – Nam. Dưới sự chỉ huy của Trần Quốc Tuấn, quân Trần rút lui chiến lược bảo toàn chủ lực, làm tiêu hao địch bằng chiến tranh nhân dân và khí hậu mùa hè, rồi tháng 5–6/1285 tổng phản công liên tiếp ở Hàm Tử, Chương Dương, Tây Kết (chém Toa Đô), giải phóng Thăng Long và đánh tan quân Thoát Hoan tại Vạn Kiếp.',
          '1287 – 1288 (Kháng chiến chống Nguyên – Mông lần thứ ba và Chiến thắng Bạch Đằng): Rút kinh nghiệm thua về hậu cần, Hốt Tất Liệt huy động đại quân kèm hạm đội vận tải lương thực lớn của Trương Văn Hổ sang xâm lược lần ba. Trần Khánh Dư phục kích tiêu diệt toàn bộ đoàn thuyền lương tại Vân Đồn, đẩy quân Thoát Hoan ở Vạn Kiếp vào cảnh tuyệt lương buộc phải rút chạy. Ngày 9/4/1288, Trần Quốc Tuấn nhử toàn bộ thủy quân của Ô Mã Nhi, Phàn Tiếp vào trận địa cọc ngầm trên sông Bạch Đằng lúc triều rút, đánh tan hạm đội và bắt sống các tướng chỉ huy địch.',
          '1289 – 1400 (Hậu chiến, Thiền phái Trúc Lâm và suy thoái cuối Trần): Dưới thời Trần Nhân Tông, Anh Tông, Minh Tông, Đại Việt tái thiết hưng thịnh, sáng lập Thiền phái Trúc Lâm (1299), mở rộng lãnh thổ hòa bình qua hôn nhân công chúa Huyền Trân (nhận châu Ô, châu Lý năm 1306). Tuy nhiên, từ nửa sau thế kỷ XIV (đời Dụ Tông trở đi), chế độ điền trang thái ấp phân hóa sâu sắc, nông dân phá sản nổi dậy (Ngô Bệ, Phạm Sư Ôn), biên giới phía Nam chịu nhiều cuộc tập kích của Champa (Chế Bồng Nga), tạo tiền đề cho ngoại thích Hồ Quý Ly từng bước thâu tóm quyền lực và thay thế nhà Trần năm 1400.',
        ],
        keyPoints: [
          '1010–1077: Dời đô Thăng Long, định quốc hiệu Đại Việt, đánh thắng nhà Tống trên sông Như Nguyệt.',
          '1258: Thắng lợi Đông Bộ Đầu kết thúc nhanh chóng cuộc xâm lược lần thứ nhất của Mông Cổ.',
          '1285: Sau Diên Hồng và "vườn không nhà trống", tổng phản công Hàm Tử – Chương Dương – Tây Kết giải phóng Thăng Long.',
          '1288: Chặn đứt hậu cần tại Vân Đồn và quyết chiến toàn thắng trên sông Bạch Đằng.',
        ],
      },
      {
        key: 'analysis',
        title: '7. Phân tích chuyên sâu: Nghệ thuật quân sự và Căn nguyên thắng lợi trước Nguyên – Mông',
        paragraphs: [
          'Đế chế Nguyên – Mông thế kỷ XIII sở hữu đạo quân kỵ binh cơ động thiện chiến nhất thế giới cùng bộ máy chiến tranh đã hủy diệt hàng loạt đế quốc lớn hơn Đại Việt nhiều lần về dân số và diện tích. Vậy đâu là chìa khóa khiến Đại Việt chiến thắng trọn vẹn cả ba lần? Phân tích lịch sử quân sự hiện đại chỉ ra bốn trụ cột chặt chẽ: Thứ nhất là sự đồng thuận chính trị hiếm có giữa triều đình và dân chúng — thể hiện qua tinh thần Hội nghị Diên Hồng, thái độ gác bỏ tư thù của Trần Quốc Tuấn và việc triều đình không do dự rời bỏ cung điện Thăng Long để giữ lấy quân đội và lòng dân.',
          'Thứ hai là học thuyết tác chiến "tránh chỗ mạnh, đánh chỗ yếu" được Trần Quốc Tuấn nâng lên tầm nghệ thuật khoa học. Kỵ binh Mông Cổ vô địch ở thế tiến công nhanh trên đồng bằng rộng mở, nhưng lại cực kỳ dễ tổn thương trước địa hình sông ngòi chằng chịt, khí hậu nhiệt đới ẩm và đặc biệt là bài toán hậu cần tiếp tế cho hàng chục vạn quân cùng chiến mã. Chiến thuật "thanh dã" (vườn không nhà trống) kết hợp đánh du kích của dân binh địa phương đã biến kinh đô Thăng Long thành một cái bẫy rỗng không lương thực, khiến đội quân xâm lược kiệt quệ trước khi bước vào trận đánh quyết định.',
          'Thứ ba là tư duy đánh trúng "tử huyệt hậu cần": nếu năm 1285 quân Trần cắt đứt hai gọng kìm Bắc – Nam của Thoát Hoan và Toa Đô, thì năm 1288 chiến công đánh chìm đoàn thuyền lương Trương Văn Hổ ở Vân Đồn chính là đòn chí tử quyết định toàn cục chiến tranh, buộc hạm đội Ô Mã Nhi phải rút chạy theo đúng đường thủy Bạch Đằng nơi trận địa cọc đã giăng sẵn. Thứ tư là tầm nhìn ngoại giao sau chiến thắng: giống như Lý Thường Kiệt chủ động giảng hòa với nhà Tống năm 1077, ngay sau đại thắng năm 1288, vua Trần lập tức gửi sứ sang nhà Nguyên trao trả tù binh và giữ lễ triều cống hình thức để cứu vãn thể diện cho Hốt Tất Liệt, chấm dứt vĩnh viễn nguy cơ chiến tranh lần thứ tư.',
        ],
      },
      {
        key: 'outcomes',
        title: '8. Kết quả trực tiếp của kỷ nguyên Lý – Trần',
        paragraphs: [
          'Về mặt chủ quyền và vị thế quốc tế, những chiến thắng trước Bắc Tống và Nguyên – Mông đã khẳng định Đại Việt là một cường quốc khu vực có bản lĩnh độc lập tự cường tại Đông Nam Á. Chiến thắng của Đại Việt đồng thời góp phần trực tiếp chặn đứng làn sóng bành trướng của đế chế Mông Cổ xuống phần còn lại của Đông Nam Á lục địa và hải đảo.',
          'Về mặt văn hóa – xã hội, bốn thế kỷ Lý – Trần để lại di sản đồ sộ: quy hoạch Hoàng thành Thăng Long, Chùa Một Cột, Tháp Phổ Minh, gốm men ngọc – hoa nâu độc đáo, nền văn học chữ Hán hào hùng ("Hào khí Đông A") và những tác phẩm chữ Nôm sớm nhất đánh dấu sự tự chủ về văn tự, cùng bộ quốc sử đầu tiên Đại Việt sử ký do Lê Văn Hưu biên soạn năm 1272.',
        ],
      },
      {
        key: 'long_term_impact',
        title: '9. Tác động dài hạn trong tiến trình lịch sử dân tộc',
        paragraphs: [
          'Di sản sâu bền nhất của thời đại Lý – Trần nằm ở ba phương diện: (1) Trung tâm địa – chính trị Thăng Long – Hà Nội được xác lập từ Chiếu dời đô năm 1010 đã trở thành trái tim của đất nước suốt hơn một thiên niên kỷ; (2) Học thuyết giữ nước gắn liền với tư tưởng "khoan thư sức dân để làm kế sâu rễ bền gốc" của Trần Quốc Tuấn trở thành kim chỉ nam cho mọi cuộc kháng chiến bảo vệ Tổ quốc về sau từ Lam Sơn, Tây Sơn đến thế kỷ XX; và (3) Bản sắc văn hóa Đại Việt dung hòa, nhân bản, gắn đạo với đời (Thiền phái Trúc Lâm) đã định hình chiều sâu tinh thần Việt Nam.',
          'Tuy vậy, quá trình suy thoái cuối thời Trần nửa sau thế kỷ XIV cũng để lại bài học lịch sử sâu sắc về mặt thể chế: mô hình quản trị dựa trên quý tộc tôn thất và hệ thống điền trang – thái ấp rộng lớn tuy phát huy hiệu quả gắn kết tuyệt vời trong chiến tranh giữ nước, nhưng khi hòa bình kéo dài lại dẫn đến sự tập trung ruộng đất vào tay quý tộc, bần cùng hóa nông dân và kìm hãm sự phát triển của tầng lớp quan lại khoa cử — tạo nên cuộc khủng hoảng cấu trúc buộc xã hội phải tìm lối thoát qua cải cách cuối thế kỷ XIV và mô hình nhà nước Nho giáo quan liêu thời Lê sơ thế kỷ XV.',
        ],
      },
      {
        key: 'significance',
        title: '10. Ý nghĩa lịch sử',
        paragraphs: [
          'Thời đại Lý – Trần là minh chứng hùng hồn nhất cho năng lực kiến thiết văn minh và sức mạnh sinh tồn của dân tộc Việt Nam thời trung đại. Từ một quốc gia mới phục hồi độc lập ở thế kỷ X, chỉ trong vòng vài thế kỷ, Đại Việt đã vươn lên đứng ngang hàng về văn hóa và bản lĩnh chính trị với các trung tâm lớn trong khu vực, đánh bại những đế chế hùng mạnh nhất thời đại mà vẫn giữ được cốt cách nhân văn, khoan hòa và tầm nhìn hòa bình lâu dài.',
        ],
      },
      {
        key: 'debates',
        title: '11. Các tranh luận học thuật và hướng nghiên cứu tiếp tục',
        paragraphs: [
          'Đánh giá về Thái sư Trần Thủ Độ và cuộc chuyển giao Lý – Trần (1225–1226): Sử học trung đại Nho giáo nhiều lần phê phán thủ đoạn chính trị khốc liệt của Trần Thủ Độ đối với tôn thất nhà Lý; ngược lại, nhiều nhà sử học hiện đại nhấn mạnh bối cảnh nhà Lý đã mất hoàn toàn năng lực kiểm soát xã hội và chính sự cứng rắn của Trần Thủ Độ đã kịp thời tái dựng một triều đại đủ sức chống lại cuộc xâm lược Mông Cổ sắp tới.',
          'Tranh luận về quy mô thực tế của các đội quân trong kháng chiến chống Nguyên – Mông: Sử cũ thường ghi con số ước lệ rất lớn (như 50 vạn quân Nguyên năm 1285 hay 30 vạn quân năm 1287–1288). Nhiều nhà sử học quân sự hiện đại đối chiếu với Nguyên sử và điều kiện hậu cần thời trung đại cho rằng tổng quân số chiến đấu trực tiếp (chưa tính dân phu vận tải) có thể thấp hơn con số ước lệ cổ điển, nhưng vẫn duy trì ưu thế áp đảo tuyệt đối so với dân số Đại Việt lúc bấy giờ (ước chỉ khoảng vài triệu người).',
          'Về nguyên nhân sụp đổ của nhà Trần cuối thế kỷ XIV: Giới sử học thảo luận giữa hai nhóm nhân tố — sự lạc hậu của chế độ điền trang thái ấp và hôn nhân nội tộc nhà Trần từ bên trong, hay tác động cộng hưởng của biến đổi khí hậu (hạn hán, vỡ đê liên miên thế kỷ XIV) và áp lực quân sự kéo dài từ Champa dưới thời Chế Bồng Nga.',
        ],
        epistemicCallout: {
          kind: 'debate',
          title: 'Đọc số liệu quân số thời trung đại một cách phê phán',
          body: 'Các con số quân số như "10 vạn", "30 vạn", "50 vạn" trong sử biên niên cổ (Đại Việt sử ký toàn thư, Tống sử, Nguyên sử) thường bao gồm cả lực lượng hậu cần, thủy thủ, dân phu hoặc mang tính ước lệ cổ truyền, cần được đặt trong phân tích hậu cần hiện đại thay vì hiểu cứng nhắc theo chuẩn thống kê quân sự hiện đại.',
        },
      },
    ],
    sourceIds: ['src-dvsktt', 'src-kdvstgcm', 'src-viensuhoc-lsvn', 'src-baotang-lsqg', 'src-tapchi-ncls'],
    figureIds: ['fig-ly-cong-uan', 'fig-ly-thuong-kiet', 'fig-tran-quoc-tuan', 'fig-tran-nhan-tong'],
    eventIds: [
      'evt-chieu-doi-do-thang-long',
      'evt-khang-chien-chong-tong-1075-1077',
      'evt-hoi-nghi-binh-than-dien-hong',
      'evt-chien-thang-bach-dang-1288',
    ],
    relatedArticleIds: ['art-ch-04', 'art-ch-03'],
  },
];
