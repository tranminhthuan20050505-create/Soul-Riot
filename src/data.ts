import { Product, Review, FAQItem } from './types';

export const STREETWEAR_PRODUCTS: Product[] = [
  {
    id: 'sr-001',
    name: 'ÁO HOODIE SIÊU NẶNG REBEL THREADS',
    category: 'Hoodies',
    price: 190,
    collection: 'DROP 001 — UNDERGROUND RIOT',
    image: '/src/assets/images/sr_hoodie_1779518567831.png',
    description: 'Được dệt từ sợi bông chải kỹ siêu trọng lượng 500GSM, phom dáng oversized rộng rãi này sở hữu lớp hoàn thiện mài rách bụi bặm và giặt dầu wash loang cá tính. Mặt sau nổi bật với kiểu chữ ký tự "SOUL RIOT" màu đỏ thẫm hỗn loạn, phản ánh di sản thời trang đường phố thô mộc đầy gai góc.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Đen Nhám (Matte Black)', 'Xám Khói Loang (Ashes of Riot)'],
    isNew: true,
    stockQty: 7,
    specs: {
      material: '100% Cotton French Terry Hữu Cơ Cao Cấp',
      fit: 'Oversized dáng thụng, vai trễ (drop-shoulder)',
      weight: 'Siêu nặng tay (Super Heavyweight 500GSM)'
    },
    details: [
      'Dệt từ sợi bông French Terry cao cấp siêu dày 500GSM',
      'Đường viền cổ mài rách thủ công và cổ tay xù xước tự nhiên',
      'Hình in phồng Plastisol mật độ cao màu đỏ Crimson ở mặt sau',
      'Mũ trùm đầu hai lớp dày dặn đứng phom cực đẹp (không dùng dây rút rẻ tiền)',
      'Đã co trước và giặt silicone để mang lại cảm giác mịn màng nhưng vẫn cực kỳ bền bỉ',
      'Sản xuất thủ công với số lượng cực kỳ giới hạn. Thiết kế tại Paris, rèn giũa tại Tokyo.'
    ]
  },
  {
    id: 'sr-002',
    name: 'QUẦN CARGO CHIẾN THUẬT TACTICAL ARMOR',
    category: 'Pants',
    price: 240,
    collection: 'DROP 001 — UNDERGROUND RIOT',
    image: '/src/assets/images/sr_cargo_1779518584520.png',
    description: 'Quần túi hộp hàng hiệu nâng cao được thiết kế từ vải ripstop kỹ thuật chống rách và gia cố chắc chắn. Trang bị dây đai nén có thể điều chỉnh linh hoạt, khóa kim loại nhôm mạ bạc bạc anod hóa và bao đựng tiện ích thao tác nhanh.',
    sizes: ['30', '32', '34', '36'],
    colors: ['Xám Chì Kim Loại (Metallic Gray)', 'Đen Tuyệt Đối (Vantablack)'],
    isNew: true,
    stockQty: 4,
    specs: {
      material: 'Vải Canvas Ripstop Công Nghệ Trượt Nước',
      fit: 'Dáng ôm bo gấu gọn gàng, có dây rút tùy chỉnh cổ chân',
      weight: 'Ripstop Phom Đứng Mật Độ Cao (380GSM)'
    },
    details: [
      'Vải buồm ripstop quân sự công nghiệp hạng nặng với lớp phủ chống nước tối ưu',
      'Túi hộp bất đối xứng tiện ích với nắp đóng từ tính kép',
      'Hệ thống đai khóa cài tháo nhanh bằng hợp kim nhôm anodized dẻo dai',
      'Phần gấu quần rút dây chun co giãn để thay đổi linh hoạt giữa phom rộng và phom túm',
      'Tích hợp móc treo chữ D-Ring chịu lực nặng trên cạp quần để treo phụ kiện'
    ]
  },
  {
    id: 'sr-003',
    name: 'ÁO KHOÁC KHÍ ĐỘNG HỌC VORTEX URBAN',
    category: 'Outerwear',
    price: 320,
    originalPrice: 420,
    collection: 'DROP 001 — UNDERGROUND RIOT',
    image: '/src/assets/images/sr_jacket_1779518604013.png',
    description: 'Áo khoác Technical Bomber dáng lửng bất đối xứng chuẩn công nghiệp được chế tạo với màng nylon mờ bảo vệ chống chịu thời tiết khắc nghiệt. Sở hữu các túi tay áo mô-đun tháo rời, khóa kéo kỹ thuật chống nước ép nhiệt và các điểm gắn đai ngực chiến thuật chuyên dụng.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Đen Bóng Nhám (Gloss Matte-Black)', 'Xám Đá Obsidian (Obsidian Gray)'],
    sale: true,
    stockQty: 3,
    specs: {
      material: 'Màng Nylon 3 Lớp Chống Chịu Thời Tiết Khắc Nghiệt',
      fit: 'Phom hộp Technical sắc nét',
      weight: 'Cấu trúc màng composite chống gió nước tuyệt vời'
    },
    details: [
      'Màng ngoài chống thấm nước hoàn toàn kể cả các đường may ép keo chặt chẽ',
      'Khóa kéo đôi bất đối xứng chính với tay kéo bằng thép đen và mờ chắn chắn',
      'Hệ thống dây đai đeo chéo ngực bên trong có thể tháo rời linh hoạt',
      'Bốn túi chéo thao tác nhanh chống bão với đường viền cắt laser ép màng nhiệt',
      'Bo chun tay trong chống gió lùa tích hợp thêm khe xỏ ngón cái tiện dụng'
    ]
  },
  {
    id: 'sr-004',
    name: 'COMBO THẮT LƯNG ĐAI KHÓA KIM VUỐT SẮT + MŨ BEANIE',
    category: 'Accessories',
    price: 95,
    collection: 'DROP 001 — UNDERGROUND RIOT',
    image: '/src/assets/images/sr_acc_1779518621766.png',
    description: 'Một thắt lưng đai dù bản to kết hợp cùng khóa cài tháo nhanh bằng hợp kim siêu cứng, đi kèm mũ Beanie len gân rách thời trang dạo phố cao cấp. Thắt lưng chiến thuật nổi bật với logo thương hiệu "SOUL RIOT" khắc laser độ tương phản cao bên cạnh đinh tán thô chịu lực.',
    sizes: ['FREE SIZE'],
    colors: ['Bạc Tươi Nguyên Bản (Sterling Raw Silver)', 'Đỏ Công Nghiệp (Industrial Red)'],
    isNew: true,
    stockQty: 12,
    specs: {
      material: 'Lõi Thắt Lưng Dù Cường Lực & Mũ Beanie Acrylic',
      fit: 'Một size duy nhất (Tùy chỉnh độ dài linh hoạt)',
      weight: 'Phần cứng hợp kim kẽm siêu nặng tay'
    },
    details: [
      'Khóa Cobra bằng hợp kim kẽm tháo nhanh bằng lò xo chịu lực cực lớn',
      'Đi kèm mũ len dệt gân co giãn cao ấm áp phong cách rách tơi bụi bặm trong combo',
      'Sợi nylon chiến thuật 1000D mật độ cực cao (bản rộng thắt lưng 3.8cm)',
      'Chi tiết chữ ký khắc laser tinh xảo nằm gọn gàng bên hông khóa',
      'Lớp mạ chân không chống ăn mòn, chống trầy xước bền bỉ theo thời gian'
    ]
  },
  {
    id: 'sr-005',
    name: 'ÁO PHÔNG OVERSIZED VẾT RÁCH THỜI GIAN',
    category: 'Outerwear', // Sử dụng áo thun phân vào topwear/outerwear tương đương
    price: 110,
    collection: 'DROP 001 — UNDERGROUND RIOT',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    description: 'ÁO thun dáng rộng oversized màu đen cổ điển được giặt wash mài xước cực mạnh, nổi rõ những đường viền xơ rách xước tinh tế, những đường khâu kim đôi lệch phá cách và hình in đồ họa thương hiệu loang lổ vết tẩy loang đầy ngẫu hứng nghệ thuật.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Đen Phai Loang Tẩy (Vintage Bleach Black)', 'Xám Than Acid Wash (Acid Washed Charcoal)'],
    stockQty: 15,
    specs: {
      material: '100% Cotton Bông Chải Hạng Nặng',
      fit: 'Dáng hộp rộng rãi vai trễ, buông sụp phóng khoáng',
      weight: 'Vải thun siêu dày dặn dệt nén (280GSM)'
    },
    details: [
      'Vải thun cotton chải kỹ hạng nặng 280GSM giữ phom tuyệt hảo',
      'Đường viền cổ và lai tay mài rách tơi mộc mạc làm bật tinh thần nổi loạn punk đường phố',
      'Kỹ thuật in tẩy màu loang sâu vintage (không lo bị nứt gãy hình in theo thời gian)',
      'Nhuộm enzyme và giặt tẩm hóa giúp tạo hiệu ứng xám loang lổ có chiều sâu'
    ]
  },
  {
    id: 'sr-006',
    name: 'DÂY CHUYỀN XÍCH CHRONIC PROTOCOL METAL',
    category: 'Accessories',
    price: 140,
    originalPrice: 180,
    collection: 'DROP 001 — UNDERGROUND RIOT',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    description: 'Dây chuyền xích phong cách Cuban dày bản công nghiệp kết mạ ruthenium khói huyền ảo kết hợp tinh tế cùng bộ khóa móc carabiner bảo mật thô mộc. Tạo điểm nhấn cấu trúc nặng tay tuyệt đối cho bất kỳ bộ trang phục đường phố cá tính nào.',
    sizes: ['FREE SIZE'],
    colors: ['Mạ Ruthenium Đen Khói (Oxidized Ruthenium)', 'Thép Đánh Bóng Nguyên Bản (Polished Steel)'],
    sale: true,
    stockQty: 8,
    specs: {
      material: 'Thép Không Gỉ Y Tế 316L Thượng Hạng',
      fit: 'Chiều dài 48cm nổi bật vững chãi',
      weight: 'Kim loại đặc nặng 240g đầm tay'
    },
    details: [
      'Chế tác hoàn toàn từ thép không gỉ y tế 316L không gây kích ứng da',
      'Các mắt xích Cuban dày khối vuông vức (rộng 12mm) được đánh bóng gương hoàn hảo',
      'Phủ thêm lớp mạ kim loại quý hiếm Ruthenium tạo sắc khói titan công nghiệp mờ bụi bặm',
      'Kết nối bằng đai khóa móc lò xo hai đầu siêu chịu lực, tháo lắp thông minh'
    ]
  }
];

export const BRAND_REVIEWS: Review[] = [
  {
    id: 'rev-001',
    author: 'Kaelen R.',
    text: 'Áo hoodie 500GSM cầm nặng tay kinh khủng! Chiếc áo hoodie dày và đứng phom nhất tôi từng sở hữu. Đáng đến từng đồng xu bỏ ra canh drop.',
    rating: 5,
    date: '2026-05-18'
  },
  {
    id: 'rev-002',
    author: 'Renée V.',
    text: 'Chiếc quần cargo mặc lên phom ngầu đét như đi chiến đấu thực sự, tiếng lách cách từ các đai khóa bấm kim loại nghe cực kỳ sướng tai. Các dây đai cho phép tùy biến bóp phom siêu dễ.',
    rating: 5,
    date: '2026-05-14'
  },
  {
    id: 'rev-003',
    author: 'Mako T.',
    text: 'Hỗ trợ khách hàng quá chu đáo. Vận chuyển nhanh quốc tế DHL có mã theo dõi thời gian thực cực kỳ chuẩn xác. Độ hoàn thiện thô rách này cao hơn cả Balenciaga.',
    rating: 5,
    date: '2026-05-10'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Các bộ sưu tập drop có giới hạn không?',
    answer: 'Cực kỳ giới hạn. Chúng tôi phản đối dây chuyền may hàng loạt đại trà. Mỗi bộ sưu tập chỉ có duy nhất từ 100 đến 300 sản phẩm được phân phối trên toàn cầu. Một khi đã cháy hàng, chúng tôi sẽ KHÔNG BAO GIỜ tái sản xuất thiết kế đó dưới bất kỳ hình thức nào. Điều này bảo toàn giá trị độc quyền tối thượng cho cộng đồng.'
  },
  {
    question: 'Vải Hoodie "Siêu Nặng 500GSM" thực chất mang ý nghĩa gì?',
    answer: 'GSM là viết tắt của Grams per Square Meter (Gram trên mỗi mét vuông vải). Để so sánh, áo hoodie thương mại thông thường ngoài các shop đại trà chỉ nặng khoảng 220 đến 280GSM. Áo của SOUL RIOT được dệt bằng công thức đan nén thô 500GSM độc quyền của chúng tôi, tạo ra lớp áo siêu dày, siêu ấm, đầm tay cực kỳ vững chãi và lưu giữ nguyên vẹn phom hộp rộng qua nhiều năm tháng giặt giũ.'
  },
  {
    question: 'Hàng được vận chuyển từ đâu và tốc độ giao hàng mất bao lâu?',
    answer: 'Mọi đơn hàng đều được xử lý đóng gói thủ công bằng các túi bảo vệ màu đen mờ quân sự không thấm nước và gửi chuyển phát nhanh ngẫu tốc từ các trạm kho phân phối chính tại Paris và Tokyo. Thời gian giao hàng toàn cầu qua không vận Express chỉ mất từ 2-4 ngày làm việc có kèm tracking code cao cấp ưu tiên.'
  },
  {
    question: 'Cách lựa chọn kích thước (Sizing) và phom dáng như thế nào?',
    answer: 'Hầu hết các trang phục nửa trên (Hoodie, Tshirt, Jacket) được cắt may theo phom dáng phủ thụng (oversized và boxy) đặc trưng của văn hóa đường phố cao cấp. Quần được may bo gấu thể thao bóp dần nhưng hông đùi rộng thoáng có đai chiến thuật tùy biến. Bạn nên chọn đúng size thông thường của mình để lên đúng ý đồ thiết kế rộng rãi thanh thoát, hoặc lùi đi 1 size để có dáng ôm regular gọn gàng vừa vặn hơn học thuật.'
  },
  {
    question: 'Chính sách đổi trả sản phẩm được quy định như thế nào?',
    answer: 'Do đặc tính số lượng có hạn và độ quý hiếm độc quyền của mỗi đợt thả xích sản phẩm, chúng tôi áp dụng chính sách đổi mới hoặc thu đổi trả tiền trong vòng 14 ngày kể từ ngày giao hàng thành công, với điều kiện sản phẩm chưa qua sử dụng, còn nguyên nhãn mác niêm mạc và vẫn được bọc kín gọn gàng trong các túi đen mờ bảo mật quân sự ban đầu.'
  }
];
