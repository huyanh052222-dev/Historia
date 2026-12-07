import type { SourceRecord } from '../types/library';

export const SOURCES: SourceRecord[] = [
  {
    id: 'src-dvsktt',
    title: 'Đại Việt sử ký toàn thư (大越史記全書)',
    shortTitle: 'Đại Việt sử ký toàn thư',
    authorsOrInstitution:
      'Ngô Sĩ Liên và các sử thần triều Lê sơ – Lê trung hưng (chủ biên hiệu đính hiện đại: Viện Khoa học Xã hội Việt Nam)',
    originalPeriod: 'Thế kỷ XV – XVII (bản khắc in Nội các quan bản năm Chính Hòa thứ 18, 1697)',
    publicationInfo:
      'Bản dịch tiếng Việt nhiều tập, NXB Khoa học xã hội, Hà Nội (nhiều lần tái bản có khảo đính chữ Hán và chú giải).',
    publisher: 'NXB Khoa học xã hội (hiệu đính từ bản Nội các quan bản 1697)',
    publicationYear: '1697 (bản khắc gốc); bản dịch khảo đính hiện đại tái bản nhiều lần',
    tier: 'primary_chronicle',
    sourceCategory: 'Sử liệu gốc',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-02', 'ch-03', 'ch-04', 'ch-05', 'ch-06', 'ch-07'],
    copyrightStatus: 'public_domain_historical',
    usageTerms:
      'Nguyên bản Hán văn thế kỷ XVII thuộc di sản công cộng; bản dịch tiếng Việt hiện đại và chú giải thuộc quyền xuất bản của đơn vị dịch thuật — thư viện chỉ dẫn thư mục và tổng hợp diễn giải học thuật, không sao chép toàn văn bản dịch.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Bộ quốc sử biên niên quan trọng bậc nhất của Việt Nam thời quân chủ, gồm Ngoại kỷ (từ Hồng Bàng đến hết Ngô) và Bản kỷ (từ Đinh đến hết Lê Gia Tông). Phần Ngoại kỷ ghi chép nhiều truyền thuyết và dã sử cần đối chiếu chặt với khảo cổ học; phần Bản kỷ từ thế kỷ X trở đi có giá trị sử liệu gốc cao nhưng vẫn mang góc nhìn chính thống Nho giáo thời Lê.',
    recommendedCheckAction:
      'Cần đối chiếu trực tiếp quyển, tờ và nguyên văn Hán văn trên bản in khảo đính (NXB Khoa học xã hội) trước khi trích dẫn niên đại chi tiết hoặc nguyên văn chiếu, biểu.',
  },
  {
    id: 'src-kdvstgcm',
    title: 'Khâm định Việt sử Thông giám cương mục (欽定越史通鑑綱目)',
    shortTitle: 'Khâm định Việt sử Thông giám cương mục',
    authorsOrInstitution: 'Quốc sử quán triều Nguyễn (Phan Thanh Giản tổng tài cùng các sử thần biên soạn)',
    originalPeriod: 'Biên soạn 1856–1881, khắc in năm 1884 (triều Tự Đức – Kiến Phúc)',
    publicationInfo:
      'Bản dịch tiếng Việt của Viện Sử học, NXB Giáo dục / NXB Khoa học xã hội, Hà Nội.',
    publisher: 'Quốc sử quán triều Nguyễn (bản dịch: NXB Giáo dục / NXB Khoa học xã hội)',
    publicationYear: '1884 (khắc in gốc); bản dịch tiếng Việt hiện đại của Viện Sử học',
    tier: 'primary_chronicle',
    sourceCategory: 'Sử liệu gốc',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-02', 'ch-03', 'ch-04', 'ch-05', 'ch-06', 'ch-07', 'ch-08'],
    copyrightStatus: 'public_domain_historical',
    usageTerms:
      'Nguyên bản khắc in năm 1884 thuộc phạm vi công cộng; bản dịch tiếng Việt của Viện Sử học chỉ được tham chiếu thư mục và đối chiếu địa danh – niên biểu, không trích chép nguyên chương.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Bộ thông sử viết theo thể cương mục gồm Tiền biên và Chính biên (từ Hùng Vương đến hết nhà Lê năm 1789), có hệ thống lời phê của vua Tự Đức và phần khảo cứu địa danh – niên đại phong phú của sử thần thế kỷ XIX. Rất hữu ích để đối chiếu chéo với Đại Việt sử ký toàn thư, nhưng cần tách bạch nhận định chính trị của triều Nguyễn (đặc biệt về nhà Mạc, nhà Hồ và Tây Sơn).',
    recommendedCheckAction:
      'Cần tra cứu trực tiếp bản dịch Viện Sử học (quyển Tiền biên / Chính biên cụ thể) để đối chiếu sai dị về địa danh cổ và niên biểu.',
  },
  {
    id: 'src-viensuhoc-lsvn',
    title: 'Lịch sử Việt Nam (Bộ 15 tập)',
    shortTitle: 'Lịch sử Việt Nam — Viện Sử học (15 tập)',
    authorsOrInstitution:
      'Viện Sử học — Viện Hàn lâm Khoa học xã hội Việt Nam (Trần Đức Cường tổng chủ biên cùng tập thể tác giả)',
    originalPeriod: 'Công trình tổng hợp học thuật thế kỷ XXI',
    publicationInfo:
      'NXB Khoa học xã hội, Hà Nội (bộ thông sử tiêu chuẩn 15 tập, từ khởi thủy đến đầu thế kỷ XXI).',
    publisher: 'NXB Khoa học xã hội (Viện Sử học — Viện Hàn lâm KHXH Việt Nam)',
    publicationYear: '2013–2017 (xuất bản bộ 15 tập và tái bản)',
    tier: 'institute_research',
    sourceCategory: 'Công trình nghiên cứu học thuật',
    isPrimary: false,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-01', 'ch-02', 'ch-03', 'ch-04', 'ch-05', 'ch-06', 'ch-07', 'ch-08', 'ch-09', 'ch-10'],
    copyrightStatus: 'copyrighted_reference_only',
    usageTerms:
      'Ấn phẩm nghiên cứu có bản quyền của NXB Khoa học xã hội và tập thể tác giả. Thư viện tuyệt đối không sao chép nội dung sách; chỉ sử dụng làm khung phân kỳ chuẩn và trích dẫn thư mục để người đọc tự đối chiếu bản in.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Bộ thông sử hàn lâm có hệ thống biên khảo hiện đại nhất của giới sử học trong nước, tích hợp kết quả khảo cổ học, sử học, dân tộc học và lưu trữ. Phù hợp làm khung phân kỳ chuẩn cho thư viện; tuy nhiên từng chuyên đề vẫn cần đối chiếu thêm với công bố quốc tế và tư liệu lưu trữ gốc khi có tranh luận học thuật.',
    recommendedCheckAction:
      'Cần đối chiếu số tập, chương và chú thích tài liệu gốc tương ứng trong từng tập của bộ 15 tập khi bổ sung bài chuyên sâu.',
  },
  {
    id: 'src-baotang-lsqg',
    title: 'Hồ sơ trưng bày, hiện vật và chuyên khảo Bảo tàng Lịch sử Quốc gia Việt Nam',
    shortTitle: 'Tư liệu Bảo tàng Lịch sử Quốc gia',
    authorsOrInstitution: 'Bảo tàng Lịch sử Quốc gia Việt Nam (VNMH)',
    originalPeriod: 'Hệ thống trưng bày hiện vật từ Tiền sử đến Cận – Hiện đại',
    publicationInfo:
      'Danh mục hiện vật trưng bày thường trực, bảo vật quốc gia và các tập san nghiên cứu của Bảo tàng Lịch sử Quốc gia, Hà Nội.',
    publisher: 'Bảo tàng Lịch sử Quốc gia Việt Nam',
    publicationYear: 'Cập nhật định kỳ theo hệ thống trưng bày và hồ sơ bảo vật quốc gia',
    tier: 'museum_archive',
    sourceCategory: 'Tài liệu lưu trữ',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-01', 'ch-02', 'ch-04', 'ch-05', 'ch-06', 'ch-08', 'ch-09'],
    copyrightStatus: 'state_archive_restricted',
    usageTerms:
      'Hồ sơ hiện vật và hình ảnh bảo tàng chịu sự quản lý của Bảo tàng Lịch sử Quốc gia Việt Nam. Thư viện không dùng ảnh sao chép trái phép; mọi tham chiếu đều ở dạng danh mục thư mục học thuật.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Nguồn tư liệu vật chất quan trọng về trống đồng Đông Sơn (Ngọc Lũ, Hoàng Hạ), vũ khí Cổ Loa, gốm Lý – Trần, ấn tín và sắc phong các triều đại. Thư viện cá nhân hiện chỉ tham chiếu ở mức danh mục trưng bày; mọi thông số đo đạc, ký hiệu kho và ảnh hiện vật cần kiểm tra trực tiếp từ hồ sơ bảo tàng.',
    recommendedCheckAction:
      'Kiểm tra hồ sơ hiện vật và ký hiệu bảo tàng chính thức trước khi đính kèm ảnh tư liệu hoặc trích dẫn niên đại tuyệt đối của hiện vật cụ thể.',
  },
  {
    id: 'src-khaoco-dongson',
    title: 'Hệ thống tư liệu khảo cổ học Tiền sử – Sơ sử Việt Nam (Sơn Vi, Hòa Bình, Bắc Sơn, Phùng Nguyên – Đông Sơn)',
    shortTitle: 'Tư liệu Viện Khảo cổ học (Tiền sử – Đông Sơn)',
    authorsOrInstitution: 'Viện Khảo cổ học — Viện Hàn lâm Khoa học xã hội Việt Nam',
    originalPeriod: 'Các đợt khai quật khảo cổ học từ đầu thế kỷ XX đến nay',
    publicationInfo:
      'Tạp chí Khảo cổ học, loạt chuyên khảo về Văn hóa Sơn Vi, Văn hóa Hòa Bình, Văn hóa Đông Sơn và báo cáo "Những phát hiện mới về khảo cổ học", NXB Khoa học xã hội.',
    publisher: 'Viện Khảo cổ học — NXB Khoa học xã hội',
    publicationYear: 'Xuất bản liên tục nhiều thập niên (tổng hợp đến hiện nay)',
    tier: 'institute_research',
    sourceCategory: 'Công trình nghiên cứu học thuật',
    isPrimary: false,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-01', 'ch-02'],
    copyrightStatus: 'copyrighted_reference_only',
    usageTerms:
      'Báo cáo khai quật và chuyên khảo thuộc bản quyền Viện Khảo cổ học và NXB Khoa học xã hội. Chỉ dẫn thư mục học thuật và tóm tắt khái niệm khoa học được đồng thuận, không sao chép bản vẽ/bảng số liệu gốc.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Cung cấp bằng chứng địa tầng, công cụ đá cuội ghè đẽo, đồ gốm và kỹ nghệ luyện kim đồng – sắt làm nền tảng khoa học cho giai đoạn tiền sử và sơ sử. Niên đại tuyệt đối (C14/AMS) của nhiều di chỉ vẫn đang tiếp tục được hiệu chỉnh theo các đợt khai quật mới.',
    recommendedCheckAction:
      'Đối chiếu trực tiếp báo cáo khai quật và bảng hiệu chỉnh niên đại C14 trên Tạp chí Khảo cổ học khi cần nêu số liệu địa tầng chi tiết.',
  },
  {
    id: 'src-nxukhxh-vanlang',
    title: 'Hùng Vương dựng nước và Nghiên cứu khảo cổ – lịch sử Thành Cổ Loa',
    shortTitle: 'Nghiên cứu Thời đại Hùng Vương & Cổ Loa',
    authorsOrInstitution: 'Viện Sử học & Viện Khảo cổ học — Viện Hàn lâm Khoa học xã hội Việt Nam',
    originalPeriod: 'Các kỷ yếu nghiên cứu liên ngành từ cuối thập niên 1960 đến nay',
    publicationInfo:
      'Loạt tập san Hùng Vương dựng nước và các chuyên khảo về Thành Cổ Loa, NXB Khoa học xã hội, Hà Nội.',
    publisher: 'NXB Khoa học xã hội',
    publicationYear: '1970–1974 (tập san Hùng Vương dựng nước) và các chuyên khảo Cổ Loa sau này',
    tier: 'academic_monograph',
    sourceCategory: 'Công trình nghiên cứu học thuật',
    isPrimary: false,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-01', 'ch-02'],
    copyrightStatus: 'copyrighted_reference_only',
    usageTerms:
      'Chuyên khảo liên ngành có bản quyền xuất bản; thư viện chỉ tổng hợp phương pháp luận phân định truyền thuyết và khảo cổ học theo chuẩn trích dẫn học thuật.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Tập hợp kết quả nghiên cứu liên ngành (khảo cổ học, sử học, ngôn ngữ học, dân tộc học) về giai đoạn Văn Lang – Âu Lạc và cấu trúc ba vòng thành Cổ Loa. Giúp phân định rạch ròi giữa cốt lõi lịch sử – khảo cổ (quá trình phân hóa xã hội, trị thủy, thủ lĩnh liên minh bộ lạc) với lớp phủ truyền thuyết dân gian.',
    recommendedCheckAction:
      'Kiểm chứng trực tiếp các báo cáo khai quật gần đây tại di tích Cổ Loa (lớp đất đắp, lò đúc mũi tên đồng, ngói ống) để cập nhật giả thuyết niên đại xây thành.',
  },
  {
    id: 'src-binhngo-daicao',
    title: 'Bình Ngô đại cáo và Lam Sơn thực lục (tư liệu Hán-Nôm thế kỷ XV)',
    shortTitle: 'Bình Ngô đại cáo & Lam Sơn thực lục',
    authorsOrInstitution: 'Nguyễn Trãi (soạn thảo Bình Ngô đại cáo); văn bản Lam Sơn thực lục biên soạn thời Lê sơ',
    originalPeriod: 'Thế kỷ XV (1428–1431 và các bản khắc in đời sau)',
    publicationInfo:
      'Tuyển tập Nguyễn Trãi toàn tập (NXB Khoa học xã hội) và các bản dịch khảo đính Lam Sơn thực lục của giới nghiên cứu Hán-Nôm.',
    publisher: 'NXB Khoa học xã hội (tuyển tập khảo đính Hán-Nôm)',
    publicationYear: '1428–1431 (nguyên tác); bản khảo đính hiện đại tái bản nhiều lần',
    tier: 'primary_chronicle',
    sourceCategory: 'Sử liệu gốc',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-06', 'ch-07'],
    copyrightStatus: 'public_domain_historical',
    usageTerms:
      'Nguyên văn cổ thế kỷ XV thuộc di sản văn hiến công cộng; phần dịch thuật và khảo chú hiện đại được tôn trọng bản quyền bằng hình thức trích dẫn thư mục.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Tư liệu đương thời trực tiếp phản ánh tư tưởng độc lập dân tộc, nhân nghĩa, diễn biến khởi nghĩa Lam Sơn và bối cảnh rút quân nhà Minh. Khi nghiên cứu, cần đối chiếu giữa văn bản tuyên ngôn chính trị (Bình Ngô đại cáo), ký sự nội bộ (Lam Sơn thực lục) với Minh thực lục để có cái nhìn hai chiều.',
    recommendedCheckAction:
      'Đối chiếu nguyên bản chữ Hán trong Nguyễn Trãi toàn tập (tập khảo đính) trước khi trích dẫn nguyên văn các đoạn văn cổ.',
  },
  {
    id: 'src-hongduc-quocluat',
    title: 'Quốc triều hình luật (Bộ luật Hồng Đức)',
    shortTitle: 'Quốc triều hình luật (Luật Hồng Đức)',
    authorsOrInstitution: 'Triều đình Lê sơ (tập đại thành dưới triều Lê Thánh Tông, 1460–1497); Viện Sử học tổ chức dịch và chú giải',
    originalPeriod: 'Thế kỷ XV (bổ sung đến thời Lê trung hưng)',
    publicationInfo:
      'Bản dịch tiếng Việt Quốc triều hình luật (Luật hình triều Lê), Viện Sử học, NXB Pháp lý / NXB Chính trị quốc gia.',
    publisher: 'Viện Sử học — NXB Pháp lý / NXB Chính trị quốc gia',
    publicationYear: 'Thế kỷ XV (nguyên điển); bản dịch tiếng Việt hiện đại nhiều lần tái bản',
    tier: 'primary_chronicle',
    sourceCategory: 'Văn bản chính thức',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-07'],
    copyrightStatus: 'public_domain_historical',
    usageTerms:
      'Văn bản pháp điển lịch sử thế kỷ XV thuộc di sản công cộng; bản dịch hiện đại và chú thích pháp lý chỉ được tham chiếu thư mục phục vụ phân tích thể chế.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Bộ pháp điển tiêu biểu nhất của nhà nước quân chủ Đại Việt với 722 điều chia thành 6 quyển, 13 chương. Thể hiện sự kết hợp giữa khuôn mẫu Đường luật với các quy phạm thuần Việt (quyền thừa kế và tài sản của phụ nữ, bảo vệ điền sản công, trách nhiệm quan lại và luật lệ biên cương).',
    recommendedCheckAction:
      'Tra cứu chính xác số điều và nguyên văn bản dịch trong Quốc triều hình luật trước khi trích dẫn điều khoản cụ thể.',
  },
  {
    id: 'src-chauban-nguyen',
    title: 'Châu bản triều Nguyễn và Mộc bản triều Nguyễn',
    shortTitle: 'Châu bản & Mộc bản triều Nguyễn',
    authorsOrInstitution:
      'Triều đình nhà Nguyễn (1802–1945); bảo quản tại Cục Văn thư và Lưu trữ nhà nước (Trung tâm Lưu trữ quốc gia I & IV)',
    originalPeriod: '1802–1945 (Di sản Tư liệu Thế giới khu vực và toàn cầu do UNESCO ghi danh)',
    publicationInfo:
      'Hệ thống danh mục mục lục Châu bản triều Nguyễn và thư mục Mộc bản triều Nguyễn do Cục Văn thư và Lưu trữ nhà nước xuất bản.',
    publisher: 'Cục Văn thư và Lưu trữ nhà nước (TTLTQG I & IV)',
    publicationYear: '1802–1945 (văn bản gốc); xuất bản mục lục và số hóa lưu trữ thời hiện đại',
    tier: 'museum_archive',
    sourceCategory: 'Tài liệu lưu trữ',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-08', 'ch-09'],
    copyrightStatus: 'state_archive_restricted',
    usageTerms:
      'Phông lưu trữ quốc gia đặc biệt chịu quy định khai thác của Cục Văn thư và Lưu trữ nhà nước. Thư viện chỉ trích dẫn ở cấp độ danh mục phông tư liệu và khuyến nghị tra cứu trực tiếp ký hiệu hồ sơ.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Nguồn văn bản hành chính gốc quý giá bậc nhất của thế kỷ XIX – nửa đầu thế kỷ XX (tấu, sớ, dụ, chỉ có ngự phê bằng mực son của các hoàng đế Nguyễn), phản ánh cải cách hành chính Minh Mạng, quản lý lãnh thổ, biển đảo, thuế khóa, đê điều và ứng phó với phương Tây.',
    recommendedCheckAction:
      'Cần tra cứu ký hiệu phông lưu trữ, tập, tờ cụ thể tại Trung tâm Lưu trữ quốc gia I/IV hoặc các tập công bố mục lục Châu bản khi trích dẫn văn bản hành chính gốc.',
  },
  {
    id: 'src-phapthuoc-nghiencuu',
    title: 'Lịch sử Việt Nam thời cận đại (1858–1945) — Chuyên khảo nghiên cứu',
    shortTitle: 'Lịch sử Việt Nam thời cận đại (1858–1945)',
    authorsOrInstitution: 'Viện Sử học và các nhà sử học cận đại Việt Nam',
    originalPeriod: 'Giai đoạn nghiên cứu 1858–1945',
    publicationInfo:
      'Các tập cận đại trong bộ Lịch sử Việt Nam (NXB Khoa học xã hội) và chuyên khảo về kinh tế – xã hội, phong trào yêu nước đầu thế kỷ XX.',
    publisher: 'NXB Khoa học xã hội / NXB Giáo dục (tài liệu nghiên cứu & giáo trình đại học)',
    publicationYear: 'Các ấn bản nghiên cứu cận đại xuất bản thế kỷ XXI',
    tier: 'official_education',
    sourceCategory: 'Tài liệu giáo dục',
    isPrimary: false,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-09'],
    copyrightStatus: 'open_educational_citation',
    usageTerms:
      'Sử dụng theo nguyên tắc tổng hợp học thuật và dẫn nguồn thư mục rõ ràng; mọi trích dẫn số liệu kinh tế – dân số cần kiểm chứng trực tiếp tại ấn phẩm in hoặc niên giám thống kê gốc.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Tổng hợp cơ cấu cai trị thuộc địa (Liên bang Đông Dương, chia ba kỳ), hai cuộc khai thác thuộc địa, sự phân hóa giai cấp mới và phổ đa dạng các khuynh hướng cứu nước từ Cần Vương, Đông Du, Duy Tân đến phong trào dân chủ và cách mạng vô sản.',
    recommendedCheckAction:
      'Đối chiếu thêm số liệu kinh tế – nhân khẩu từ niên giám thống kê Đông Dương và văn kiện gốc các phong trào khi viết chuyên khảo sâu.',
  },
  {
    id: 'src-luutruqg-1945',
    title: 'Tư liệu lưu trữ Cách mạng tháng Tám năm 1945 và Tuyên ngôn Độc lập',
    shortTitle: 'Tư liệu lưu trữ Cách mạng tháng Tám 1945',
    authorsOrInstitution: 'Cục Văn thư và Lưu trữ nhà nước Việt Nam / Bảo tàng Lịch sử Quốc gia',
    originalPeriod: 'Năm 1945–1946',
    publicationInfo:
      'Các tập văn kiện lưu trữ về Tổng khởi nghĩa tháng Tám 1945, Tuyên ngôn Độc lập ngày 2/9/1945 và Sắc lệnh Chính phủ lâm thời nước Việt Nam Dân chủ Cộng hòa.',
    publisher: 'Cục Văn thư và Lưu trữ nhà nước (TTLTQG III) & NXB Chính trị quốc gia',
    publicationYear: '1945–1946 (văn kiện gốc); tuyển tập công bố lưu trữ hiện đại',
    tier: 'museum_archive',
    sourceCategory: 'Tài liệu lưu trữ',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-09', 'ch-10'],
    copyrightStatus: 'state_archive_restricted',
    usageTerms:
      'Văn kiện nhà nước công bố công khai có giá trị tham khảo lịch sử; hồ sơ lưu trữ gốc tuân thủ quy định khai thác của Cục Văn thư và Lưu trữ nhà nước.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Nguồn văn kiện gốc xác lập sự ra đời của nhà nước Việt Nam hiện đại, bối cảnh nạn đói Ất Dậu 1945, Nhật đảo chính Pháp 9/3/1945, Quốc dân Đại hội Tân Trào và những sắc lệnh xây dựng chính quyền, bình dân học vụ, Tổng tuyển cử 6/1/1946.',
    recommendedCheckAction:
      'Kiểm tra văn bản gốc trong Văn kiện Đảng toàn tập, Công báo Việt Nam Dân chủ Cộng hòa 1945–1946 và hồ sơ Trung tâm Lưu trữ quốc gia III trước khi trích dẫn nguyên văn.',
  },
  {
    id: 'src-hiepdinh-geneve-paris',
    title: 'Hệ thống văn kiện Hiệp định Genève (1954) và Hiệp định Paris (1973)',
    shortTitle: 'Văn kiện Hiệp định Genève 1954 & Paris 1973',
    authorsOrInstitution: 'Các bên ký kết hội nghị quốc tế; lưu trữ ngoại giao Bộ Ngoại giao Việt Nam và lưu trữ quốc tế',
    originalPeriod: '1954 và 1973',
    publicationInfo:
      'Các tuyển tập văn kiện ngoại giao Việt Nam hiện đại, NXB Chính trị quốc gia và tài liệu công bố của cơ quan lưu trữ ngoại giao.',
    publisher: 'Bộ Ngoại giao Việt Nam / NXB Chính trị quốc gia Sự thật & lưu trữ hội nghị quốc tế',
    publicationYear: '1954 & 1973 (văn kiện ký kết); tuyển tập công bố ngoại giao',
    tier: 'primary_chronicle',
    sourceCategory: 'Văn bản chính thức',
    isPrimary: true,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-10'],
    copyrightStatus: 'public_domain_historical',
    usageTerms:
      'Điều ước và văn kiện ngoại giao quốc tế là tư liệu công cộng phục vụ nghiên cứu; chú giải biên tập thuộc quyền xuất bản của đơn vị ấn hành — chỉ tham chiếu thư mục.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Hai văn kiện ngoại giao đa phương mang tính bước ngoặt của lịch sử Việt Nam thế kỷ XX: Hiệp định Genève (20–21/7/1954) chấm dứt chiến tranh Đông Dương lần thứ nhất cùng Tuyên bố cuối cùng về giới tuyến quân sự tạm thời vĩ tuyến 17; Hiệp định Paris (27/1/1973) về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam.',
    recommendedCheckAction:
      'Đối chiếu nguyên văn các điều khoản pháp lý và biên bản ngoại giao được giải mật (cả trong nước và quốc tế) khi phân tích sâu về điều khoản thi hành.',
  },
  {
    id: 'src-doimoi-1986',
    title: 'Văn kiện Đại hội đại biểu toàn quốc lần thứ VI (1986) và Nghiên cứu Kinh tế – Xã hội thời kỳ Đổi Mới',
    shortTitle: 'Văn kiện Đại hội VI (1986) & Nghiên cứu Đổi Mới',
    authorsOrInstitution:
      'NXB Chính trị quốc gia Sự thật & Viện Hàn lâm Khoa học xã hội Việt Nam (cùng báo cáo thống kê Tổng cục Thống kê)',
    originalPeriod: 'Từ tháng 12/1986 đến 2026',
    publicationInfo:
      'Văn kiện Đại hội Đảng thời kỳ Đổi Mới, Niên giám Thống kê Việt Nam và các công trình tổng kết 30–40 năm Đổi Mới.',
    publisher: 'NXB Chính trị quốc gia Sự thật & Tổng cục Thống kê Việt Nam',
    publicationYear: '1986–2026 (hệ thống văn kiện và niên giám thống kê định kỳ)',
    tier: 'institute_research',
    sourceCategory: 'Văn bản chính thức',
    isPrimary: false,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-10'],
    copyrightStatus: 'open_educational_citation',
    usageTerms:
      'Văn kiện chính thức và niên giám thống kê được tham chiếu theo chuẩn trích dẫn học thuật; các chỉ số giai đoạn 2020–2026 cần kiểm tra bản phát hành chính thức mới nhất của Tổng cục Thống kê.',
    verificationStatus: 'needs_direct_inspection',
    notes:
      'Ghi nhận bước ngoặt từ kinh tế kế hoạch hóa tập trung bao cấp sang kinh tế hàng hóa nhiều thành phần định hướng xã hội chủ nghĩa, cải cách nông nghiệp (Khoán 10), bình thường hóa quan hệ quốc tế, gia nhập ASEAN (1995), WTO (2007) và chuyển đổi kinh tế – số hóa giai đoạn sau. Các số liệu gần năm 2026 cần cập nhật trực tiếp từ Niên giám Thống kê chính thức.',
    recommendedCheckAction:
      'Kiểm tra trực tiếp Niên giám Thống kê và văn kiện công bố chính thức cho mọi chỉ số kinh tế – xã hội giai đoạn 2020–2026.',
  },
  {
    id: 'src-tapchi-ncls',
    title: 'Tạp chí Nghiên cứu Lịch sử (Danh mục tham khảo học thuật)',
    shortTitle: 'Tạp chí Nghiên cứu Lịch sử — Viện Sử học',
    authorsOrInstitution: 'Viện Sử học — Viện Hàn lâm Khoa học xã hội Việt Nam',
    originalPeriod: 'Xuất bản định kỳ từ năm 1954 (tiền thân là Tập san Văn Sử Địa) đến nay',
    publicationInfo: 'Ấn phẩm học thuật có phản biện của Viện Sử học, Hà Nội.',
    publisher: 'Viện Sử học Việt Nam',
    publicationYear: '1954–2026 (xuất bản định kỳ hằng tháng)',
    tier: 'scholarly_journal',
    sourceCategory: 'Tài liệu tham khảo bổ trợ',
    isPrimary: false,
    url: null,
    accessedAt: '2026-12-07',
    periodIds: ['ch-01', 'ch-02', 'ch-05', 'ch-06', 'ch-07', 'ch-08', 'ch-09', 'ch-10'],
    copyrightStatus: 'copyrighted_reference_only',
    usageTerms:
      'Bài nghiên cứu trên tạp chí thuộc bản quyền Viện Sử học và từng tác giả. Thư viện chỉ nêu ở cấp danh mục tạp chí tham khảo bổ trợ cho các mục tranh luận sử học, không tự ý bịa số báo hoặc số trang.',
    verificationStatus: 'catalog_reference_only',
    notes:
      'Diễn đàn học thuật trung tâm của giới sử học Việt Nam, nơi công bố các bài tranh luận chuyên sâu về phân kỳ lịch sử, cải cách Hồ Quý Ly, vị thế nhà Mạc, tính chất phong trào Tây Sơn, triều Nguyễn thế kỷ XIX và lịch sử hiện đại. Thư viện dẫn nguồn ở cấp danh mục tạp chí — không bịa số báo hay số trang cụ thể khi chưa kiểm chứng trực tiếp.',
    recommendedCheckAction:
      'Tra cứu mục lục số báo, tên tác giả và số trang cụ thể trên thư viện tạp chí in hoặc cơ sở dữ liệu thư viện quốc gia khi bổ sung chú thích chân trang.',
  },
];
