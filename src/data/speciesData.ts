export interface TaxonomyInfo {
  kingdom: string;
  phylum: string;
  className: string;
  order: string;
  family: string;
  genus: string;
  species: string;
}

export interface SpeciesImage {
  src: string;
  caption: string;
  sourceLabel: string;
}

export interface SpeciesRecord {
  id: string;
  code: string;
  commonName: string;
  scientificName: string;
  synonyms: string;
  otherNames: string;
  familyVi: string;
  familyLat: string;
  conservationStatus: string;
  redBookListed: boolean;
  zone: 'Trong nhà màng (150 m²)' | 'Ngoài nhà màng (Vườn bảo tồn)';
  altitudeRange: string;
  partUsed: string;
  qrPlaque: string;
  images: SpeciesImage[];
  sourceDoc: string;
  taxonomy: TaxonomyInfo;
  part1: {
    morphology: string[];
    botanicalNotes: string[];
    distributionCaoBang: string;
    distributionVietnam: string;
    distributionWorld: string;
    ecology: string[];
    partUsedDetail: string;
    chemicalComposition: string;
    uses: string[];
    remedies: string[];
  };
  part2: {
    propagation: string[];
    seedlingStandard: string;
    plantingSeason: string;
    soilAndSpacing: string;
    fertilization: string;
    cultivationAndCare: string[];
    pestManagement: string[];
    harvestAndProcessing: string[];
    storageAndLabeling: string[];
  };
  part3: {
    standardRef: string;
    macroscopic: string;
    microscopic: string;
    powder: string;
    identification: string;
    qualityMetrics: { label: string; value: string }[];
    processing: string;
    preparation: string;
    storage: string;
    propertiesMeridians: string;
    indications: string;
    dosage: string;
    contraindications?: string;
  };
}

export const PROJECT_METADATA = {
  centerName: 'TRUNG TÂM KHOA HỌC, CÔNG NGHỆ, ĐỔI MỚI SÁNG TẠO VÀ CHUYỂN ĐỔI SỐ',
  instituteName: 'VIỆN ĐỔI MỚI SÁNG TẠO QUỐC GIA (NACENTECH)',
  ministry: 'BỘ KHOA HỌC VÀ CÔNG NGHỆ',
  taskTitle:
    'Nghiên cứu xây dựng vườn bảo tồn nguồn gen cây thuốc bản địa quý, hiếm của Cao Bằng tại Khu Nông nghiệp ứng dụng công nghệ cao xã Lê Chung, huyện Hòa An, tỉnh Cao Bằng',
  location: 'Khu Nông nghiệp ứng dụng công nghệ cao xã Lê Chung, huyện Hòa An, tỉnh Cao Bằng',
  scaleGreenhouse: '300 m² trong nhà màng (150 m² Đẳng sâm + 150 m² Thất diệp nhất chi hoa)',
  scaleOutdoor: '750 m² ngoài nhà màng (vườn bảo tồn nguồn gen)',
  monitoringPeriod: '04/2026 – 10/2026',
};

export const SPECIES_DATABASE: SpeciesRecord[] = [
  {
    id: 'dang-sam',
    code: 'CB-GEN-01',
    commonName: 'Đẳng sâm',
    scientificName: 'Codonopsis javanica (Blume) Hook. f. et Thomson',
    synonyms: 'Campanumoea javanica Blume, 1826',
    otherNames: 'Cây đùi gà, ngân đằng; mằn rày cáy (Tày); co nhả dõi (Thái); cang hô (H’Mông)',
    familyVi: 'Họ Hoa chuông',
    familyLat: 'Campanulaceae',
    conservationStatus: 'Sách Đỏ Việt Nam (1996) • Nghị định 48/2002/NĐ-CP (II.A)',
    redBookListed: true,
    zone: 'Trong nhà màng (150 m²)',
    altitudeRange: '500 – 1.600 m',
    partUsed: 'Rễ củ phơi/sấy khô',
    qrPlaque: 'images/qr/qr-dang-sam.jpg',
    images: [
      {
        src: 'images/species/dang-sam-1.jpg',
        caption: 'Hình thái thân leo, lá mọc đối và rễ củ Đẳng sâm (Codonopsis javanica)',
        sourceLabel: '1. CSDL Đẳng sâm.docx',
      },
    ],
    sourceDoc: '1. CSDL Đẳng sâm.docx',
    taxonomy: {
      kingdom: 'Thực vật (Plantae)',
      phylum: 'Hạt kín (Angiospermae)',
      className: 'Hai lá mầm (Dicotyledones)',
      order: 'Bộ Cúc (Asterales)',
      family: 'Họ Hoa chuông (Campanulaceae)',
      genus: 'Chi Ngân đằng (Codonopsis)',
      species: 'Codonopsis javanica (Blume) Hook.f. et Thoms.',
    },
    part1: {
      morphology: [
        'Cây thảo sống lâu năm leo bằng thân quấn, dài 1–2 m hoặc hơn. Rễ củ hình trụ dài, đường kính 1,5–2,5 cm, ít phân nhánh, đầu rễ phình to, sần sùi, mặt ngoài có nhiều vết sẹo của thân cũ.',
        'Thân mảnh màu lục nhạt hoặc hơi pha tím, lúc non có lông sau nhẵn. Lá mọc đối, ít khi mọc so le, hình trứng rộng (dài 3–8 cm, rộng 2–4 cm), gốc hình tim, đầu nhọn, mặt dưới trắng xám, cuống lá dài 2–6 cm.',
        'Hoa mọc đơn độc ở kẽ lá, cuống dài 2–6 cm; tràng hình chuông màu trắng hoặc hơi vàng, họng có vân tím; 5 nhị rời; bầu hình cầu có 5 ô, nhiều noãn.',
        'Quả nang hình cầu đường kính 1–2 cm, 5 cạnh mờ, màu tím hoặc tím đen khi chín; hạt nhiều, màu vàng nhạt, bóng. Toàn cây có nhựa mủ trắng.',
      ],
      botanicalNotes: [
        'Chi Codonopsis Blume trên thế giới có khoảng 44 loài, ở Việt Nam có 3 loài. Khác với C. pilosula và C. tangshen nhập từ Trung Quốc (lá nhỏ hơn, mọc so le, bầu 3 ô), Đẳng sâm Việt Nam có bầu 5 ô.',
        'Do khai thác nhiều năm, nguồn Đẳng sâm ở các tỉnh biên giới phía Bắc đã giảm sút nghiêm trọng, được đưa vào Sách Đỏ Việt Nam (1996), Danh lục Đỏ cây thuốc Việt Nam (2001) và Danh mục II.A Nghị định 48/2002/NĐ-CP.',
      ],
      distributionCaoBang:
        'Sườn núi Khau Luông, núi Cốc Bó; sườn núi Phia Oắc; sườn đồi ven Khu di tích Pác Bó; và xóm Bó Dường, xã Thạch An.',
      distributionVietnam:
        'Hà Giang, Lào Cai (Sa Pa, Bát Xát, Bắc Hà…), Lai Châu, Yên Bái, Tuyên Quang, Phú Thọ, Bắc Kạn, Cao Bằng, Lạng Sơn, Sơn La, Hòa Bình, Thanh Hóa, Nghệ An; miền Nam có tại Kon Tum, Quảng Nam, Lâm Đồng.',
      distributionWorld: 'Trung Quốc, Lào, Thái Lan, Indonesia, Myanmar, Ấn Độ.',
      ecology: [
        'Mọc tập trung ở vùng núi độ cao từ 500 m trở lên (càng vào phía Nam chỉ thấy ở 800–1.600 m), leo quấn lên cây bụi, ven rừng kín thường xanh ẩm hoặc trảng thứ sinh sau nương rẫy.',
        'Cây ưa ẩm, ưa sáng và hơi chịu bóng lúc nhỏ. Sinh trưởng mạnh từ tháng 3 đến tháng 8; phần thân leo tàn lụi vào mùa đông; tái sinh tự nhiên bằng hạt, sau ≥ 3 năm cho khai thác.',
      ],
      partUsedDetail: 'Rễ củ đã được làm khô (phơi hoặc sấy).',
      chemicalComposition:
        'Sucrose, Glucose, Inulin, Alcaloid, Scutellarein Glucoside, Fructose, CP1, CP2, CP3, Galactose, Arabinose, Mannose, Xylose, Rhamnose, Syringin, N-Hexyl β-D-Glucopyranoside, Ethyl α-D-Fructofuranoside.',
      uses: [
        'Làm thuốc bổ trong trường hợp tỳ vị suy yếu, kém ăn, thiếu máu.',
        'Dùng trong các bài thuốc chữa ỉa chảy, ho, miệng khô khát nước và đau dạ dày. Liều thường dùng 8–20 g/ngày (có thể tới 20–40 g/ngày) dạng thuốc sắc, thuốc viên, cao lỏng hoặc ngâm rượu.',
      ],
      remedies: [
        'Trị Tỳ Vị hư yếu, khí huyết đều suy, ăn ít, khát, tiêu chảy lâu ngày, thoát giang.',
        'Trị trung khí suy nhược, ỉa chảy do tỳ hư, vàng da do huyết hư, tiêu ra máu, rong kinh.',
        'Trị thiếu máu mạn, gầy ốm, bệnh bạch huyết, bệnh ở tụy tạng.',
        'Trị hư lao, nội thương, hoạt tả, lỵ lâu ngày, khí suyễn, băng huyết và các chứng thai sản.',
      ],
    },
    part2: {
      propagation: [
        'Nhân giống chủ yếu bằng hạt (lượng hạt 2,5–2,7 kg/ha; vườn ươm 300–400 m²/ha) hoặc vô tính bằng mầm đầu rễ. Chọn hạt từ cây 2–3 năm tuổi, tỷ lệ nảy mầm ≥ 75%.',
        'Thu quả chín tím đen (tháng 10–12), bóp lấy hạt, ủ túi vải ẩm đến khi nhú mầm. Bầu PE 7 × 12 cm gồm 80% đất tầng AB + 20% phân hữu cơ hoai mục.',
        'Gieo 1–2 hạt/bầu, phủ đất 1–2 cm và rơm rạ; giữ ẩm 80–90% dưới mái lưới che. Hạt nảy mầm sau 5–10 ngày; bón thúc hữu cơ ủ Trichoderma và cắm que làm giá thể leo.',
      ],
      seedlingStandard:
        'Chiều cao ≥ 25 cm, cây xanh đẹp, có 4–5 cặp lá, tán lá đều, không sâu bệnh.',
      plantingSeason: 'Vụ Xuân hè (tháng 2–4) và vụ Hè thu (tháng 7–9).',
      soilAndSpacing:
        'Cày sâu 30–35 cm, lên luống cao 25–30 cm, mặt luống rộng 0,9–1,0 m, thoát nước tốt. Khoảng cách trồng 0,3 × 0,4 m.',
      fertilization:
        '15 tấn phân chuồng hoai mục + 250 kg urê + 200 kg supe lân + 175 kg kali sunfat + 500 kg vôi/ha. Tuân thủ GACP-WHO: ưu tiên hữu cơ ủ hoai, tuyệt đối không dùng phân tươi và lưu hồ sơ từng đợt bón.',
      cultivationAndCare: [
        'Trồng cạnh hốc đã lấp lớp đất phủ phân lót (không đặt trực tiếp lên phân); ấn chặt gốc và tưới ngay sau trồng.',
        '10–15 ngày đầu tưới 1 lần/ngày duy trì ẩm độ 70–80% bằng nước giếng khoan/nước mặt sạch; tháo nước kịp thời khi mưa úng.',
        'Trồng dặm cây chết bằng cây dự trữ; khi cây dài 30–35 cm cắm giàn leo hình chữ A (cây sặt, tre hoặc lưới).',
        'Luân canh với cây họ đậu sau 1–2 vụ để cải tạo đất và cắt đứt mầm sâu bệnh.',
      ],
      pestManagement: [
        'Áp dụng quản lý dịch hại tổng hợp (IPM) theo GACP-WHO, hạn chế tối đa hóa chất.',
        'Sâu xám (Agrotis ipsilon) hại cây con; Rệp mềm (Aphis sp.): nhổ cỏ dại, dọn tàn dư, chỉ dùng Abamectin đúng quy trình khi cần.',
        'Bệnh lở cổ rễ (Rhizoctonia sp.) giai đoạn vườn ươm: loại bỏ và tiêu hủy ngay cây con bị bệnh.',
      ],
      harvestAndProcessing: [
        'Thu hoạch rễ củ sau 18–20 tháng vào ngày nắng ráo; ngừng tưới đẫm ít nhất 1 tuần trước thu hoạch.',
        'Dỡ giàn leo, cắt phần thân lá trên mặt đất, đào sâu tránh sây sát đứt củ; dụng cụ sạch không gỉ sét.',
        'Xếp củ cùng 1 chiều khi vận chuyển, không lèn chặt, không dùng phương tiện chở hóa chất/phân bón; tháo gỡ ngay khi về khu sơ chế trải bạt thoáng mát.',
      ],
      storageAndLabeling: [
        'Phơi hoặc sấy nhẹ (60–70 °C sau hấp/chưng) đến khô không dính tay; bảo quản nơi khô ráo, bao bì kín, tránh mốc mọt.',
        'Thu gom toàn bộ vỏ bao bì phân bón, thuốc BVTV vào bể chứa chuyên dụng; ghi chép đầy đủ hồ sơ GACP-WHO.',
      ],
    },
    part3: {
      standardRef: 'Dược điển Việt Nam V',
      macroscopic:
        'Rễ nạc hình trụ có khi phân nhánh, đường kính 0,3–1,5 cm, dài 6–15 cm; đầu trên phát triển to nhiều sẹo thân; mặt ngoài màu nâu đến nâu vàng; mặt cắt dọc trắng ngà đến vàng nhạt, lõi gỗ giữa phân nhánh tạo 2 rãnh dọc; thể chất chắc, dễ bẻ; mùi thơm, vị ngọt nhẹ.',
      microscopic:
        'Lớp bần 4–5 hàng tế bào chữ nhật xếp đồng tâm & xuyên tâm; mô mềm vỏ tế bào nhiều cạnh hơi dài dẹt; libe nhỏ xếp sít; mạch gỗ xếp hình nan quạt tỏa từ tâm; tia ruột thành mỏng.',
      powder:
        'Màu vàng nâu, mùi thơm, vị ngọt nhẹ. Có mảnh mô mềm, khối inulin nhiều hình dạng, hạt tinh bột đơn rốn phân nhánh, mảnh mạch điểm, tinh thể calci oxalat hình khối.',
      identification:
        'Phản ứng Liebermann-Burchard cho vòng tím đậm giữa 2 lớp dung dịch; Sắc ký lớp mỏng (Silica gel G; Cloroform-Methanol-Nước 65:35:10; chất đối chiếu lobetyolin 1 mg/ml; soi thường & UV 366 nm) cho vết cùng màu sắc và giá trị Rf.',
      qualityMetrics: [
        { label: 'Độ ẩm', value: '≤ 15,0%' },
        { label: 'Tro toàn phần', value: '≤ 6,0%' },
        { label: 'Tro không tan trong acid', value: '≤ 2,0%' },
        { label: 'Tạp chất vô cơ / Bộ phận khác', value: '≤ 1,0% / ≤ 3,0%' },
        { label: 'Kim loại nặng (Pb)', value: '≤ 20 ppm' },
        { label: 'Chất chiết được (nước, chiết nóng)', value: '≥ 35,0%' },
      ],
      processing: 'Mùa thu đông đào lấy rễ củ, rửa sạch, phơi hoặc sấy nhẹ đến khô.',
      preparation:
        'Đẳng sâm phiến (thái lát phơi khô) hoặc Đẳng sâm hấp/chưng (áp suất hơi 0,5 kg/cm² trong 30 phút hoặc chưng 2 giờ, sấy 60–70 °C).',
      storage: 'Để nơi khô ráo, trong bao bì kín, tránh mốc mọt.',
      propertiesMeridians: 'Cam, bình (hơi ôn). Vào kinh Phế, Tỳ.',
      indications:
        'Bổ tỳ, ích khí, sinh tân chỉ khát. Chủ trị: tỳ vị suy kém, phế khí hư nhược, kém ăn, đại tiện lỏng, mệt mỏi, khát nước, ốm lâu ngày khí huyết hư.',
      dosage: '20–40 g/ngày (thuốc sắc, hoàn, bột, ngâm rượu); thường phối hợp các vị thuốc khác.',
    },
  },
  {
    id: 'that-diep-nhat-chi-hoa',
    code: 'CB-GEN-02',
    commonName: 'Thất diệp nhất chi hoa',
    scientificName: 'Paris vietnamensis (Takht.) H. Li',
    synonyms: 'Trọng lâu Việt Nam, Bảy lá một hoa',
    otherNames: 'Trọng lâu Việt Nam, Bảy lá một hoa, Độc cước liên, Tảo hưu',
    familyVi: 'Họ Trọng lâu',
    familyLat: 'Melanthiaceae',
    conservationStatus: 'Quý, hiếm bản địa • Cần bảo tồn nguồn gen trong nhà màng',
    redBookListed: true,
    zone: 'Trong nhà màng (150 m²)',
    altitudeRange: '700 – 1.800 m',
    partUsed: 'Thân rễ (củ)',
    qrPlaque: 'images/qr/qr-that-diep.jpg',
    images: [],
    sourceDoc: '2 TM Dược liệu Cao Bằng 25.12.2024.docx & ND5- Nhật ký UDCNS quản lý nhà màng.docx',
    taxonomy: {
      kingdom: 'Thực vật (Plantae)',
      phylum: 'Hạt kín (Angiospermae)',
      className: 'Một lá mầm (Monocotyledones)',
      order: 'Bộ Loa kèn (Liliales)',
      family: 'Họ Trọng lâu (Melanthiaceae)',
      genus: 'Chi Trọng lâu (Paris)',
      species: 'Paris vietnamensis (Takht.) H. Li',
    },
    part1: {
      morphology: [
        'Cây thảo sống nhiều năm, thân khí sinh mọc đứng không phân nhánh; thân rễ nằm ngang, có nhiều đốt và vết sẹo để lại sau mỗi chu kỳ sinh trưởng hàng năm.',
        'Lá mọc vòng ở đỉnh thân (thường 6–9 lá, phổ biến 7 lá), phiến lá bầu dục đến mác thuôn, gân lá rõ, chiều dài lá theo dõi trong nhà màng đạt 9,5–12,8 cm vào tháng 10/2026.',
        'Hoa đơn độc mọc ở đỉnh thân phía trên vòng lá, nở vào tháng 3–4 hàng năm kéo dài 2–3 tuần; tự thụ phấn, thời điểm tung phấn 07:30–08:30 sáng.',
        'Quả chín vào tháng 9–10; khi già nứt theo khe dọc phát tán hạt, tỷ lệ kết hạt tự nhiên thấp và phụ thuộc chặt chẽ vào điều kiện tiểu khí hậu.',
      ],
      botanicalNotes: [
        'Chi Paris tại Việt Nam được xác định có ít nhất 5 loài gồm P. vietnamensis, P. xichouensis, P. cronquistii, P. delavayi và P. caobangensis.',
        'Là loài cây thuốc quý hiếm sinh trưởng chậm, rất nhạy cảm với ánh sáng trực xạ; trồng ngoài nắng gắt không che bóng sẽ bị vàng lá, cháy lá và lụi sớm.',
      ],
      distributionCaoBang:
        'Vườn bảo tồn nguồn gen tại Khu Nông nghiệp ứng dụng công nghệ cao xã Lê Chung, huyện Hòa An (mô hình nhà màng 150 m²) và các sinh cảnh rừng ẩm núi cao tỉnh Cao Bằng.',
      distributionVietnam:
        'Hoàng Su Phì (Hà Giang), Sa Pa (Lào Cai), Phong Thổ (Lai Châu), Tam Đảo (Vĩnh Phúc), Bá Thước (Thanh Hóa), Con Cuông & Kỳ Sơn (Nghệ An), Vũ Quang (Hà Tĩnh), Kon Plong (Kon Tum), Lạc Dương (Lâm Đồng).',
      distributionWorld: 'Việt Nam và vùng Vân Nam (Trung Quốc).',
      ecology: [
        'Cây rất ưa bóng và ưa ẩm, chủ yếu mọc dưới tán rừng kín ẩm, ven khe suối vùng núi cao ôn hòa; không ghi nhận mọc tự nhiên dưới ánh sáng trực xạ.',
        'Sinh trưởng mạnh vào mùa xuân – hè, bắt đầu lụi phần thân khí sinh vào cuối thu – đầu đông và nảy chồi mới từ thân rễ vào mùa xuân năm sau.',
      ],
      partUsedDetail: 'Thân rễ (củ) thu hái, rửa sạch, phơi hoặc sấy khô.',
      chemicalComposition:
        'Nhóm saponin steroid (polyphyllin I, II, VI, VII, diosgenin), phytosterol và các nguyên tố khoáng (Mg, K ổn định theo quần thể sinh thái).',
      uses: [
        'Vị thuốc quý trong y học cổ truyền dùng thanh nhiệt giải độc, tiêu sưng giảm đau, hỗ trợ trị rắn cắn, mụn nhọt, viêm họng, sốt cao co giật.',
        'Đối tượng trọng điểm trong đề tài bảo tồn nguồn gen và ứng dụng công nghệ số điều khiển tiểu khí hậu nhà màng tại Cao Bằng.',
      ],
      remedies: [
        'Theo y học cổ truyền: dùng ngoài giã đắp hoặc mài bôi hỗ trợ tiêu sưng, trị mụn nhọt và vết thương phần mềm.',
        'Phối hợp trong các bài thuốc thanh nhiệt, giải độc, giảm viêm theo chỉ định chuyên môn y học cổ truyền (lưu ý dược tính mạnh).',
      ],
    },
    part2: {
      propagation: [
        'Nhân giống vô tính bằng cắt đoạn thân rễ có mắt ngủ (thân rễ cắt đoạn vẫn tái sinh cây mới, trong khi thân khí sinh không có khả năng này).',
        'Nhân giống hữu tính bằng hạt thu tháng 9–10 nhưng tỷ lệ hình thành hạt thấp và thời gian ngủ nghỉ kéo dài.',
      ],
      seedlingStandard:
        'Cây giống khỏe mạnh, thân rễ có mầm nguyên vẹn, không thối nhũn hay sâu bệnh; chiều cao xuất vườn đồng đều.',
      plantingSeason: 'Vụ Xuân (tháng 2–4) phù hợp chu kỳ nảy chồi tự nhiên của thân rễ.',
      soilAndSpacing:
        'Đất rừng giàu mùn, tơi xốp, thoát nước tốt, tuyệt đối không úng. Trồng dưới tán rừng hoặc nhà màng che lưới đen chủ động ánh sáng & độ ẩm (quy mô thí nghiệm nhà màng 150 m²).',
      fertilization:
        'Ưu tiên phân hữu cơ hoai mục theo quy trình GACP-WHO (tham khảo ngưỡng 3.000–4.500 kg/667 m² theo Chen et al., 2010), kết hợp bổ sung vi lượng cân đối.',
      cultivationAndCare: [
        'Bắt buộc có hệ thống lưới che nắng và thông gió mái/vách; duy trì nhiệt độ nhà màng mát ổn định (20,3–29,3 °C) và độ ẩm không khí 71,5–86,0%.',
        'Tưới tự động hẹn giờ lúc 06:15 và 16:30 hàng ngày, kết hợp kiểm tra độ ẩm bề mặt luống và khả năng thoát ẩm sau tưới.',
        'Theo dõi định kỳ tỷ lệ sống, chiều cao thân, đường kính thân và chiều dài lá trên 3 ô cố định (40 cây/ô, 10 cây mẫu đo đếm/ô).',
      ],
      pestManagement: [
        'Kiểm soát độ ẩm không khí > 82% bằng mở tối đa cửa thông gió mái & vách để ngăn nấm thối thân rễ và bệnh đốm lá.',
        'Vệ sinh luống, loại bỏ lá già úa và áp dụng IPM hạn chế hóa chất theo GACP-WHO.',
      ],
      harvestAndProcessing: [
        'Thu hoạch thân rễ sau nhiều năm sinh trưởng ổn định vào cuối thu khi thân khí sinh bắt đầu tàn lụi.',
        'Đào nhẹ tránh dập củ, rửa sạch đất cát, thái phiến hoặc để nguyên củ phơi/sấy ở nhiệt độ ôn hòa.',
      ],
      storageAndLabeling: [
        'Bảo quản nơi khô thoáng, tránh ẩm mốc và mối mọt; dán nhãn truy xuất nguồn gốc lô, ngày trồng và khu nhà màng.',
      ],
    },
    part3: {
      standardRef: 'Tổng hợp Thuyết minh đề tài & Dược điển (Trọng lâu / Paris spp.)',
      macroscopic:
        'Thân rễ hình trụ dẹt hoặc hơi cong, có nhiều đốt vòng ngang nổi rõ, mặt ngoài màu nâu vàng đến nâu xám, mặt trên mang nhiều vết sẹo thân hình tròn lõm, chất chắc, mặt bẻ có tinh bột màu trắng ngà.',
      microscopic:
        'Mô mềm chứa nhiều hạt tinh bột và tế bào nhầy mang bó tinh thể calci oxalat hình kim; các bó mạch rải rác đặc trưng lớp Một lá mầm.',
      powder: 'Bột màu trắng ngà đến vàng nhạt, nhiều hạt tinh bột nhỏ và tinh thể calci oxalat hình kim.',
      identification:
        'Định tính saponin steroid bằng phản ứng tạo bọt bền và sắc ký lớp mỏng đối chiếu polyphyllin chuẩn.',
      qualityMetrics: [
        { label: 'Quy mô nhà màng thí nghiệm', value: '150 m² (3 ô × 40 cây)' },
        { label: 'Tỷ lệ sống cuối kỳ (T10/2026)', value: '87,5% (105/120 cây)' },
        { label: 'Chiều cao thân T10 (TB mẫu)', value: '43,8 cm' },
        { label: 'Đường kính thân T10 (TB mẫu)', value: '0,64 cm' },
        { label: 'Chiều dài lá T10 (TB mẫu)', value: '11,0 cm' },
        { label: 'Khung nhiệt độ nhà màng', value: '20,3 – 29,3 °C' },
      ],
      processing: 'Đào lấy thân rễ, cắt bỏ rễ con, rửa sạch, phơi khô hoặc sấy nhẹ.',
      preparation: 'Thái phiến mỏng, phơi khô trong bóng râm hoặc sấy nhẹ.',
      storage: 'Để nơi khô mát, bao bì kín, tránh ẩm mốc.',
      propertiesMeridians: 'Khổ, vi hàn, có ít độc. Vào kinh Can.',
      indications:
        'Thanh nhiệt giải độc, tiêu thũng chỉ thống, lương can định kinh. Dùng theo chỉ định y học cổ truyền.',
      dosage: '3–9 g/ngày dạng thuốc sắc hoặc bột; dùng ngoài lượng thích hợp.',
      contraindications: 'Phụ nữ có thai và người thể trạng hư hàn không tự ý sử dụng.',
    },
  },
  {
    id: 'hoang-tinh-hoa-trang',
    code: 'CB-GEN-03',
    commonName: 'Hoàng tinh hoa trắng',
    scientificName: 'Disporopsis longifolia Craib.',
    synonyms: 'Polygonatum laoticum Gagnep., 1934; Polygonatum tonkinense Gagnep., 1934',
    otherNames:
      'Hoàng tinh cách, hoàng tinh lá mọc so le, cây đét, mằn khinh lài, néng lài, voòng chính (Tày), co hán han (Thái), viằng trang (Dao)',
    familyVi: 'Họ Mạch môn',
    familyLat: 'Convallariaceae',
    conservationStatus: 'Sách Đỏ Việt Nam (1996) • Danh lục Đỏ cây thuốc VN (2006)',
    redBookListed: true,
    zone: 'Ngoài nhà màng (Vườn bảo tồn)',
    altitudeRange: '400 – 1.500 m',
    partUsed: 'Thân rễ (củ)',
    qrPlaque: 'images/qr/qr-hoang-tinh.jpg',
    images: [
      {
        src: 'images/species/hoang-tinh-1.jpg',
        caption: 'Mẫu cây Hoàng tinh hoa trắng (Disporopsis longifolia Craib.) — Ảnh 1',
        sourceLabel: '3. CSDL Hoàng tinh hoa trắng.docx',
      },
      {
        src: 'images/species/hoang-tinh-2.jpg',
        caption: 'Thân khí sinh và lá mọc so le gân hình cung — Ảnh 2',
        sourceLabel: '3. CSDL Hoàng tinh hoa trắng.docx',
      },
      {
        src: 'images/species/hoang-tinh-3.jpg',
        caption: 'Cụm hoa trắng rủ ở kẽ lá và đặc điểm sinh cảnh — Ảnh 3',
        sourceLabel: '3. CSDL Hoàng tinh hoa trắng.docx',
      },
      {
        src: 'images/species/hoang-tinh-4.jpg',
        caption: 'Thân rễ (củ) Hoàng tinh hoa trắng thu mẫu tại Cao Bằng — Ảnh 4',
        sourceLabel: '3. CSDL Hoàng tinh hoa trắng.docx',
      },
    ],
    sourceDoc: '3. CSDL Hoàng tinh hoa trắng.docx',
    taxonomy: {
      kingdom: 'Thực vật (Plantae)',
      phylum: 'Hạt kín (Angiospermae)',
      className: 'Một lá mầm (Monocotyledones)',
      order: 'Bộ Măng tây (Asparagales)',
      family: 'Họ Mạch môn (Convallariaceae)',
      genus: 'Chi Ngọc trúc (Disporopsis)',
      species: 'Disporopsis longifolia Craib.',
    },
    part1: {
      morphology: [
        'Cây thảo sống lâu năm, cao 0,6–1,0 m. Thân rễ mập gồm những khối tròn nối tiếp nhau, có sẹo to lõm ở đầu và nhiều ngấn ngang.',
        'Thân khí sinh mọc đứng, không phân nhánh, nhẵn, có đốm tía ở gốc. Lá mọc so le, không cuống, hình bầu dục dài 10–16 cm, rộng 5–6 cm, mép lượn sóng, gân lá hình cung nổi rõ ở mặt dưới.',
        'Cụm hoa mọc ở kẽ lá, 5–10 hoa có cuống rủ xuống, màu trắng; bao hoa dài 0,8–1,0 cm gồm 6 thùy hợp thành hình chén/chuông; 6 nhị.',
        'Quả mọng hình cầu hơi có 3 cạnh, màu tím đen khi chín.',
      ],
      botanicalNotes: [
        'Có giá trị kinh tế rất cao: thục hoàng tinh tại Sa Pa và Hà Giang có giá bán cao gấp 3–4 lần thục địa nhập khẩu từ Trung Quốc.',
        'Đã được đưa vào Sách Đỏ Việt Nam (1996) và Danh lục Đỏ cây thuốc Việt Nam (2006); cần bảo vệ quần thể tại Nà Hang, Pà Cò, Tam Đảo, Ba Bể và phát triển trồng dưới tán rừng.',
      ],
      distributionCaoBang:
        'Núi Khau Luông, núi Cốc Bó, vùng đệm VQG Phia Oắc – Phia Đén, khu vực ven suối Lê Nin và xóm Bó Dường (xã Thạch An).',
      distributionVietnam:
        'Cao Bằng, Lạng Sơn, Quảng Ninh, Bắc Kạn, Thái Nguyên, Tuyên Quang, Phú Thọ, Yên Bái, Lào Cai, Hà Giang, Lai Châu, Sơn La, Hòa Bình, Quảng Trị.',
      distributionWorld: 'Lào, Trung Quốc.',
      ecology: [
        'Cây ưa ẩm, ưa bóng, thường mọc gần bờ khe suối, hốc đá, dưới tán rừng ẩm núi đá vôi ở độ cao 400–1.500 m.',
        'Phần trên mặt đất lụi hàng năm vào mùa đông; tháng 3 năm sau nảy chồi mới, tháng 4 ra hoa, quả chín tháng 10–12. Tái sinh tự nhiên bằng hạt và chồi thân rễ.',
      ],
      partUsedDetail: 'Thân rễ (củ), được chế biến thành “thục địa”.',
      chemicalComposition:
        'Polysaccharid, chất nhầy, saponin steroid, acid amin và các nguyên tố vi lượng bổ dưỡng.',
      uses: [
        'Vị thuốc bổ cho người mới ốm dậy, cơ thể suy kiệt cần bồi bổ sức khỏe.',
        'Phối hợp chữa ho ra máu, đau ngực, huyết áp thấp và suy nhược thần kinh.',
      ],
      remedies: [
        'Bổ cho người yếu, ho, lao lực: Hoàng tinh 15 g, Ý dĩ 10 g, sắc 600 ml còn 200 ml, chia 3 lần/ngày.',
        'Chữa âm hư, suy lão sớm: Dịch chiết Hoàng tinh, Địa hoàng, Thiên môn đông (mỗi thứ 300 ml) cô ½ thêm mật 2.500 g, bột Bạch phục linh 1.000 g làm viên.',
        'Chữa lao phổi, ho ra máu: Hoàng tinh 500 g, Bạch cập 250 g, Bách bộ 250 g, Ngọc trúc 120 g luyện mật thành hoàn (10 g × 3 lần/ngày).',
        'Chữa đau thắt ngực, bệnh mạch vành: Hoàng tinh 15 g, Côn bố 15 g, Bá tử nhân, Xương bồ, Uất kim (mỗi vị 10 g), Diên hồ 6 g, Sơn tra 24 g.',
      ],
    },
    part2: {
      propagation: [
        'Nhân giống bằng hom củ (đầu mầm thân rễ), nuôi cấy mô hoặc gieo hạt.',
        'Hom củ bánh tẻ ươm trong bầu giá thể: 50% mùn hữu cơ + 30% đất đen + 20% cát đen + 5 kg NPK/m³.',
        'Gieo hạt: thu quả già tháng 7, ủ mềm 3–4 ngày đãi lấy hạt chìm gieo ngay; hạt nảy mầm từ tháng 8 đến tháng 3 năm sau.',
      ],
      seedlingStandard:
        'Cây sinh trưởng khỏe mạnh, không sâu bệnh, cao từ 25 cm, có 2–3 lá.',
      plantingSeason: 'Vụ Xuân hè (tháng 3) và vụ Hè thu (tháng 7–9).',
      soilAndSpacing:
        'Đất rừng giàu mùn, pH 6,0–8,0, đạt QCVN 03-MT:2015/BTNMT; nước tưới đạt QCVN 08-MT:2015/BTNMT & QCVN 39:2011/BTNMT. Luống cao 20–30 cm, rộng 1,0–1,2 m. Mật độ 83.300 cây/ha (0,4 × 0,3 m).',
      fertilization:
        '10 tấn phân chuồng + 1 tấn hữu cơ vi sinh + 1 tấn NPK (5:10:3) + 500 kg vôi bột/ha. Bón lót toàn bộ hữu cơ, lân và 50% kali; bón thúc 2 đợt (sau 3 tháng và tháng 3 năm sau).',
      cultivationAndCare: [
        'Tưới nước sạch 2 ngày/lần trong 2 tuần đầu, sau điều chỉnh theo ẩm độ đất; trồng dặm sau 7–10 ngày.',
        'Làm cỏ, xới xáo, vun gốc 1 lần/tháng trong 2 tháng đầu; luân canh cây họ đậu sau 1–2 vụ.',
      ],
      pestManagement: [
        'Nhện đỏ (Tetranychus sp., tháng 6–10): xử lý bằng hoạt chất spirotetramat, lufenuron, dầu khoáng hoặc diafenthiuron đúng liều khuyến cáo.',
        'Bệnh lở cổ rễ (Rhizoctonia solani, tháng 3–4): phun validamycin hoặc pencycuron trực tiếp vào gốc.',
        'Bệnh gỉ sắt (Puccinia sp., tháng 8–9): diệt ký chủ phụ (cây chua me đất), phun difenoconazole, hexaconazole hoặc azoxystrobin + difenoconazole.',
      ],
      harvestAndProcessing: [
        'Thu hoạch thân rễ sau 3 năm trồng vào mùa xuân hoặc mùa thu; đào sâu tránh sây sát củ.',
        'Nhặt bỏ rễ con, rửa sạch, phơi nắng nhẹ 4–5 ngày hoặc sấy ổn định 50–60 °C trong 26–30 giờ đến khô.',
      ],
      storageAndLabeling: [
        'Đóng túi 2 lớp (nilon trong + bao tải ngoài) sau khi để nguội 20–30 phút; dán nhãn đầy đủ thông tin truy xuất.',
        'Xếp kệ cách sàn 30–50 cm, cách tường 20 cm, bảo quản theo nguyên tắc FIFO, thời hạn 1 năm, không dùng hóa chất bảo quản.',
      ],
    },
    part3: {
      standardRef: 'Dược điển Việt Nam V',
      macroscopic:
        'Đại hoàng tinh: thân rễ nạc dài > 10 cm, rộng 3–6 cm, dày 2–3 cm, màu vàng nhạt đến nâu vàng, có mấu vòng và vết sẹo thân lõm; chất cứng dai, mặt bẻ như sừng, vị ngọt dai dính. Kê đầu hoàng tinh: hình trụ cong queo 3–10 cm.',
      microscopic:
        'Tế bào biểu bì thành dày; nhiều tế bào nhầy lớn chứa bó tinh thể calci oxalat hình kim rải rác trong mô mềm; bó mạch rải rác dạng đồng tâm (Đại hoàng tinh) hoặc chồng chất.',
      powder: 'Chứa mảnh mô mềm, tế bào nhầy mang tinh thể calci oxalat hình kim và các mảnh mạch.',
      identification:
        'Sắc ký lớp mỏng (Silica gel G; Ether dầu hỏa 60–90 °C : Ethyl acetat : Acid formic = 5 : 2 : 0,1; hiện màu vanilin 5% trong H₂SO₄, sấy 105 °C) cho vết cùng màu sắc và Rf với mẫu chuẩn.',
      qualityMetrics: [
        { label: 'Độ ẩm (Phụ lục 12.13)', value: '≤ 18,0%' },
        { label: 'Tro toàn phần (Phụ lục 9.8)', value: '≤ 4,0%' },
        { label: 'Tro không tan trong acid', value: '≤ 1,0%' },
        { label: 'Củ già xơ / Tạp chất khác', value: '≤ 2,0% / ≤ 1,0%' },
        { label: 'Chất chiết được (Ethanol 50%)', value: '≥ 45,0%' },
      ],
      processing:
        'Thu hoạch mùa xuân/thu, rửa sạch, luộc hoặc đồ đến hết lõi trắng rồi phơi/sấy khô.',
      preparation:
        'Hoàng tinh phiến (thái lát phơi khô) hoặc Tửu Hoàng tinh (100 kg Hoàng tinh trộn 20 L rượu, đun cách thủy hút hết rượu, thái lát phơi khô).',
      storage: 'Để nơi khô mát, tránh mốc, mọt.',
      propertiesMeridians: 'Cam, bình. Vào kinh Tỳ, Phế, Thận.',
      indications:
        'Kiện tỳ, nhuận phế, ích thận. Chủ trị: tỳ vị hư nhược, mệt mỏi, miệng khô, ăn kém, phế hư ho khan, tinh huyết bất túc, nội nhiệt tiêu khát.',
      dosage: '8–16 g/ngày dạng thuốc sắc hoặc hoàn tán.',
      contraindications: 'Người phế vị có đờm thấp nặng không nên dùng.',
    },
  },
  {
    id: 'bach-bo',
    code: 'CB-GEN-04',
    commonName: 'Bách bộ',
    scientificName: 'Stemona tuberosa Lour.',
    synonyms: 'Củ ba mươi, Dây đẹt ác',
    otherNames:
      'Củ ba mươi, Dây đẹt ác, Pê chầu chàng (H’Mông), Slam slip lạc, Mằn sòi (Tày), Bằn sam sip (Thái), Hơ linh (Bana), Mùi sầy dời, Chiêm nhị mửa đòi (Dao)',
    familyVi: 'Họ Bách bộ',
    familyLat: 'Stemonaceae',
    conservationStatus: 'Nguồn gen bản địa quý • Trồng bảo tồn theo GACP-WHO',
    redBookListed: false,
    zone: 'Ngoài nhà màng (Vườn bảo tồn)',
    altitudeRange: '300 – 1.500 m',
    partUsed: 'Rễ củ (thân rễ)',
    qrPlaque: 'images/qr/qr-bach-bo.jpg',
    images: [
      {
        src: 'images/species/bach-bo-1.jpg',
        caption: 'Thân leo và hệ lá mọc đối đặc trưng của Bách bộ — Ảnh 1',
        sourceLabel: '4. CSDL Bách bộ.docx',
      },
      {
        src: 'images/species/bach-bo-2.jpg',
        caption: 'Phiến lá hình trứng rộng gốc hình tim, 7–13 gân bên — Ảnh 2',
        sourceLabel: '4. CSDL Bách bộ.docx',
      },
      {
        src: 'images/species/bach-bo-3.jpg',
        caption: 'Hoa Bách bộ màu xanh lục có gân tía mọc ở nách lá — Ảnh 3',
        sourceLabel: '4. CSDL Bách bộ.docx',
      },
      {
        src: 'images/species/bach-bo-4.jpg',
        caption: 'Sinh cảnh phân bố Bách bộ dưới tán rừng thưa — Ảnh 4',
        sourceLabel: '4. CSDL Bách bộ.docx',
      },
      {
        src: 'images/species/bach-bo-5.jpg',
        caption: 'Chùm rễ củ Bách bộ nhiều thịt màu kem — Ảnh 5',
        sourceLabel: '4. CSDL Bách bộ.docx',
      },
      {
        src: 'images/species/bach-bo-6.jpg',
        caption: 'Mẫu dược liệu Bách bộ sau thu hái sơ chế — Ảnh 6',
        sourceLabel: '4. CSDL Bách bộ.docx',
      },
    ],
    sourceDoc: '4. CSDL Bách bộ.docx',
    taxonomy: {
      kingdom: 'Thực vật (Plantae)',
      phylum: 'Hạt kín (Angiospermae)',
      className: 'Một lá mầm (Monocots)',
      order: 'Bộ Dứa dại (Pandanales)',
      family: 'Họ Bách bộ (Stemonaceae)',
      genus: 'Chi Bách bộ (Stemona)',
      species: 'Stemona tuberosa Lour.',
    },
    part1: {
      morphology: [
        'Cây dây leo dài 3–6 m, thân hóa gỗ gần gốc, cành hình trụ; rễ củ nhiều thịt hình trụ kích thước 15–27 × 2–3 cm, màu kem.',
        'Lá thường mọc đối, hình trứng rộng đến mác (10–25 × 5–15 cm), đỉnh nhọn, gốc hình tim, mép hơi gợn sóng, có 7–13 gân bên nổi rõ, cuống lá dài 6–10 cm.',
        'Cụm hoa ở nách lá, chùm 1–3 hoa; bao hoa màu xanh lục có gân tía (3,5–7,5 × 0,7–1 cm); nhị dựng đứng, chỉ nhị màu đỏ.',
        'Quả nang hình trứng thuôn dài 3,2–5,5 × 1,5–2,5 cm; chứa 5–8 hạt có phần phụ lông.',
      ],
      botanicalNotes: [
        'Định lượng theo Dược điển Việt Nam V yêu cầu hàm lượng alcaloid toàn phần ≥ 0,50% tính theo tuberostemonin LG (C₂₂H₃₃NO₄) theo dược liệu khô kiệt.',
        'Ngoài giá trị y học, dịch chiết rễ củ Bách bộ còn có hoạt tính diệt ký sinh trùng và làm thuốc trừ sâu sinh học nguồn gốc thực vật.',
      ],
      distributionCaoBang:
        'Bìa rừng thứ sinh xã Thạch An; chân núi Cốc Bó (xã Quảng Hòa); chân núi đá vôi quanh Pác Bó (xã Trường Hà); chân núi Khau Luông (phường Tân Giang) và bìa rừng thưa xã Thanh Công, Phan Thanh.',
      distributionVietnam:
        'Hòa Bình, Sơn La, Lạng Sơn, Quảng Ninh, Nghệ An, Hà Tĩnh, Cao Bằng, Lào Cai và các tỉnh trung du miền núi phía Bắc.',
      distributionWorld: 'Đông Nam Á, miền Nam Trung Quốc, Ấn Độ và một số vùng của Úc.',
      ecology: [
        'Phân bố dưới tán rừng thưa, ven bờ bụi và chân núi nơi đất giàu mùn, tơi xốp, đủ ẩm và thoát nước tốt (cây không chịu úng).',
        'Phạm vi độ cao tự nhiên 300–1.500 m, lượng mưa trung bình năm ≥ 1.500 mm, tránh vùng thường có sương muối băng giá.',
      ],
      partUsedDetail: 'Thân rễ (rễ củ) dùng tươi hoặc luộc sơ, chẻ dọc, phơi/sấy khô.',
      chemicalComposition:
        'Alcaloid nhóm Stemona (chủ yếu tuberostemonin LG — C₂₂H₃₃NO₄ ≥ 0,50%), tinh bột, đường và acid hữu cơ.',
      uses: [
        'Chữa ho kéo dài, ho gà, ho do cảm lạnh, ho lao, viêm phế quản mạn tính và hen suyễn.',
        'Dùng ngoài trị chấy, ghẻ, ngứa da, giun kim, ký sinh trùng trên vật nuôi và chế phẩm trừ sâu thực vật.',
      ],
      remedies: [
        'Bách bộ tẩm mật: 100 kg Bách bộ thái lát trộn 12,5 kg mật ong luyện, ủ 30 phút, sao nhỏ lửa không dính tay (ôn phế chỉ ho).',
        'Dùng ngoài: nấu nước sắc đặc rửa hoặc nấu cao bôi trị chấy, rận, ghẻ lở, giun kim.',
      ],
    },
    part2: {
      propagation: [
        'Nhân giống bằng chồi gốc (15/2–15/3): xử lý α-NAA 150 ppm cho tỷ lệ mọc chồi cao nhất, giữ ẩm 70–75%, nhiệt độ 23–25 °C.',
        'Nhân giống bằng hạt (tháng 8–9): ngâm nước ấm 54 °C, ủ nứt nanh, gieo rãnh 5 × 3 cm; nảy mầm sau 20–25 ngày. Khi có 3–4 lá tưới đạm 36–40 kg urê/ha; đóng bầu ở 60 ngày tuổi.',
      ],
      seedlingStandard:
        'Cao ≥ 30 cm, ≥ 5 lá thật, đường kính gốc ≥ 0,15 cm, bộ rễ khỏe, không sâu bệnh/cụt ngọn (tuổi vườn ươm 120–150 ngày).',
      plantingSeason: 'Tháng 3–4 và tháng 7–9 (trồng vào ngày râm mát hoặc mưa phùn).',
      soilAndSpacing:
        'Đất pH 5,5–7,0, tầng đất dày ≥ 0,7 m, độ tàn che 70–80%. Cuốc hố 40 × 40 × 40 cm; khoảng cách trồng 0,3 × 0,4 m.',
      fertilization:
        '10 tấn phân chuồng + 1 tấn hữu cơ vi sinh + 1 tấn NPK (5:10:3) + 500 kg vôi bột/ha. Ngừng bón phân ít nhất 90 ngày trước thu hoạch.',
      cultivationAndCare: [
        'Trồng dặm sau 20–30 ngày đảm bảo tỷ lệ sống năm thứ nhất > 90%.',
        'Phát cỏ, xới đất bán kính 0,4–0,6 m định kỳ 4 lần/năm từ năm thứ 2; cắm cọc leo cao 1,5–2 m sau trồng 2–3 tháng.',
        'Luân canh với cây họ đậu (đậu tương, lạc) để cải tạo đất.',
      ],
      pestManagement: [
        'Động vật rừng (chuột, sóc, lợn rừng): rào lưới/phên tre quanh vườn và đặt bẫy kiểm soát.',
        'Bệnh vàng lá thối củ (Fusarium oxysporum): chống ngập úng, dọn bỏ cây bệnh, xử lý Ridomil Gold hoặc Nano đồng theo nguyên tắc 4 đúng (Thông tư 19/2021/TT-BNNPTNT); cách ly BVTV ≥ 14 ngày trước thu hoạch.',
      ],
      harvestAndProcessing: [
        'Thu hoạch củ sau 3 năm trồng vào mùa khô khi thân khí sinh bắt đầu tàn lụi (củ đạt đường kính 1–1,5 cm, khối lượng ≥ 20 g). Ngừng tưới đẫm ≥ 1 tuần trước thu.',
        'Rửa sạch, đồ vừa chín hoặc nhúng nước sôi, bổ đôi củ to, phơi/sấy cách nhiệt 50–60 °C đến khô giòn (độ ẩm < 18%).',
      ],
      storageAndLabeling: [
        'Đóng túi 2 lớp (PE trong + bao tải dứa ngoài), xếp kệ cách sàn 20–30 cm, cách tường 20 cm; kho ≤ 30 °C, ẩm độ ≤ 70% (bảo quản 12 tháng, hoặc 2 năm nếu ẩm độ củ < 15%).',
        'Nhãn ghi bằng bút bi nước/bút chì trên bìa dày, không tẩy xóa; tuân thủ hồ sơ GACP-WHO.',
      ],
    },
    part3: {
      standardRef: 'Dược điển Việt Nam V',
      macroscopic:
        'Rễ củ đường kính 1–2 cm, để nguyên hoặc cắt/bổ đôi; mặt ngoài vàng nâu nhạt nhiều nếp nhăn dọc; mặt cắt ngang mô mềm vỏ dày màu vàng nâu, lõi giữa màu trắng ngà.',
      microscopic:
        'Lớp bần ngoài cùng; mô mềm vỏ rất dày gồm tế bào gần tròn thành mỏng; nội bì 1 lớp tế bào chữ nhật thành dày; libe-gỗ cấp 1 phân hóa hướng tâm xếp xen kẽ sát nhau; mô mềm tủy thành mỏng.',
      powder:
        'Mảnh bần màu vàng; mảnh mô mềm chứa hạt tinh bột hình trái xoan (rốn lệch tâm, vân đồng tâm rõ); sợi dài thành dày khoang rộng; mảnh mạch điểm; tinh thể calci oxalat hình cầu gai và hình khối.',
      identification:
        'Chiết Soxhlet 2 g bột bằng methanol/ethanol 96% trong 2 giờ (kiểm tra hết alcaloid bằng thuốc thử Mayer), chiết lỏng-lỏng pH 10 bằng ether & cloroform, chuẩn độ ngược HCl 0,1N bằng NaOH 0,1N (chỉ thị đỏ methyl).',
      qualityMetrics: [
        { label: 'Độ ẩm (Phụ lục 9.6)', value: '≤ 14,0%' },
        { label: 'Tro toàn phần (Phụ lục 9.8)', value: '≤ 5,0%' },
        { label: 'Tạp chất (Phụ lục 12.11)', value: '≤ 1,0%' },
        { label: 'Alcaloid toàn phần (tuberostemonin LG)', value: '≥ 0,50%' },
        { label: 'Độ nhiễm khuẩn (QCVN)', value: 'Đạt mức 4' },
      ],
      processing:
        'Đào mùa thu lúc trời khô ráo, rửa sạch, cắt rễ hai đầu, đồ vừa chín hoặc nhúng nước sôi, phơi/sấy 50–60 °C đến khô.',
      preparation:
        'Bách bộ phiến (thái lát dày phơi khô) hoặc Bách bộ tẩm mật (100 kg thái lát + 12,5 kg mật ong luyện, ủ 30 phút, sao nhỏ lửa).',
      storage: 'Để nơi khô, ráo, tránh ẩm, mốc.',
      propertiesMeridians: 'Cam, khổ, vi ôn. Vào kinh Phế.',
      indications:
        'Ôn phế, nhuận phế, chỉ ho, sát trùng. Chủ trị: ho mới/ho lâu ngày, ho gà, ho lao, viêm phế quản mạn; dùng ngoài trị chấy rận, ghẻ lở, giun kim.',
      dosage: '8–12 g/ngày (sắc, cao, viên, bột); dùng ngoài nấu nước rửa hoặc cao bôi.',
      contraindications: 'Người tỳ vị hư hàn không dùng.',
    },
  },
  {
    id: 'soi-rung',
    code: 'CB-GEN-05',
    commonName: 'Sói rừng',
    scientificName: 'Sarcandra glabra (Thunb.) Nakai',
    synonyms: 'Chloranthus brachystachys Blume; Chloranthus glaber (Thunb.) Makino; Sarcandra chloranthus',
    otherNames:
      'Sói lãng, sói nhẵn, cửu tiết kim túc lan, cửu tiết trà, cửu tiết phong, trúc tiết trà, tiếp cốt liên, thảo sách hồ, tiếp cốt mộc',
    familyVi: 'Họ Hoa sói',
    familyLat: 'Chloranthaceae',
    conservationStatus: 'Cây dược liệu quý bản địa • Vườn bảo tồn Cao Bằng',
    redBookListed: false,
    zone: 'Ngoài nhà màng (Vườn bảo tồn)',
    altitudeRange: 'Dưới 1.000 m',
    partUsed: 'Toàn cây (lá, thân, rễ, hoa)',
    qrPlaque: 'images/qr/qr-soi-rung.jpg',
    images: [],
    sourceDoc: '2 TM Dược liệu Cao Bằng 25.12.2024.docx',
    taxonomy: {
      kingdom: 'Thực vật (Plantae)',
      phylum: 'Hạt kín (Angiospermae)',
      className: 'Hai lá mầm (Dicotyledones)',
      order: 'Bộ Hoa sói (Chloranthales)',
      family: 'Họ Hoa sói (Chloranthaceae)',
      genus: 'Chi Sói (Sarcandra)',
      species: 'Sarcandra glabra (Thunb.) Nakai',
    },
    part1: {
      morphology: [
        'Cây nhỏ thường xanh cao 1–2 m, thân nhẵn, các mấu hơi phồng; nhánh tròn không lông.',
        'Lá mọc đối, phiến hình bầu dục hay ngọn giáo dài 7–20 cm, rộng 2–8 cm, có 5–7 cặp gân bên, mép lá răng cưa nhọn và thô, cuống lá dài 5–8 mm.',
        'Cụm hoa bông kép ít nhánh, hoa nhỏ màu trắng không cuống, có 1 nhị; bầu nhụy hình trứng không vòi.',
        'Quả mọng nhỏ hình gần tròn, đường kính 3–4 mm, khi chín có màu đỏ hoặc đỏ gạch. Ra hoa tháng 6–7, quả chín tháng 8–9.',
      ],
      botanicalNotes: [
        'Được nghiên cứu rộng rãi tại Trung Quốc, Mỹ, Nhật Bản và Việt Nam nhờ hoạt tính kháng khuẩn song song với khả năng ức chế khối u (Kang et al., 2008).',
        'Hoa Sói rừng có hương thơm thanh, thường được dùng ướp trà trong dân gian.',
      ],
      distributionCaoBang: 'Thạch An, Nguyên Bình, Tĩnh Túc và vườn bảo tồn xã Lê Chung, huyện Hòa An.',
      distributionVietnam:
        'Hà Giang (Vị Xuyên), Sơn La (Mộc Châu), Cao Bằng, Lạng Sơn (Hữu Lũng, Bắc Sơn), Vĩnh Phúc (Tam Đảo), Hà Nội, Thừa Thiên Huế, Kon Tum (Đăk Glei, Kon Plong), Lâm Đồng (Đà Lạt, Bảo Lộc).',
      distributionWorld: 'Trung Quốc, Triều Tiên, Nhật Bản, Ấn Độ, Việt Nam và Malaysia.',
      ecology: [
        'Mọc hoang ở vùng núi đất, rìa rừng và ven đồi ẩm ở độ cao đến 1.000 m.',
        'Ưa khí hậu mát ẩm, ánh sáng tán xạ dưới tán rừng thưa; tái sinh tốt bằng hom thân và hạt.',
      ],
      partUsedDetail: 'Toàn cây thu hái vào mùa hạ – thu, dùng tươi hoặc phơi khô.',
      chemicalComposition: 'Sesquiterpen lacton, coumarin (isofraxidin), flavonoid (astilbin) và tinh dầu.',
      uses: [
        'Theo Đông y: vị đắng, tính hơi ấm; hoạt huyết giảm đau, khử phong trừ thấp, tiêu viêm giải độc.',
        'Dân gian dùng rễ ngâm rượu trị đau tức ngực; lá sắc hỗ trợ trị lao, giã đắp rắn cắn, ngâm rượu xoa bóp vết thương, phong thấp, đau nhức xương.',
        'Hỗ trợ kháng khuẩn và ức chế khối u theo các nghiên cứu dược lý hiện đại.',
      ],
      remedies: [
        'Rễ Sói rừng ngâm rượu uống hỗ trợ giảm đau tức ngực, hoạt huyết.',
        'Lá và cành Sói rừng sắc nước uống hoặc ngâm rượu xoa bóp hỗ trợ giảm đau nhức xương khớp, phong thấp, mụn nhọt.',
      ],
    },
    part2: {
      propagation: [
        'Giâm hom (cây 2 năm tuổi): nhúng hom vào dung dịch ABT-1 200 mg/L trong 30 phút đạt tỷ lệ ra rễ 88,7% (Qiu, 2012), hoặc IBA 200 mg/L đạt 82% (Liu et al., 2008).',
        'Nhân giống in vitro: phát sinh chồi 80% trên MS + BA 1,0 mg/L; nhân chồi hệ số 6,2 trên MS + BA 2,0 mg/L + NAA 0,3 mg/L; ra rễ 100% trên 1/2 MS + NAA 1,0 mg/L hoặc IBA 0,2 mg/L.',
      ],
      seedlingStandard: 'Cây hom/in vitro bộ rễ phát triển đều, xanh khỏe, không sâu bệnh.',
      plantingSeason: 'Vụ Xuân và đầu mùa mưa (tháng 3–5 hoặc tháng 7–9).',
      soilAndSpacing:
        'Đất rừng ẩm giàu mùn, thoát nước tốt dưới tán cây che bóng nhẹ hoặc nhà lưới bảo tồn.',
      fertilization:
        'Bón lót phân hữu cơ hoai mục theo chuẩn GACP-WHO, bổ sung phân vi sinh và NPK cân đối theo giai đoạn sinh trưởng.',
      cultivationAndCare: [
        'Giữ ẩm thường xuyên trong giai đoạn cây mới trồng, làm cỏ định kỳ và tỉa cành tạo tán thông thoáng.',
        'Ghi chép nhật ký chăm sóc và theo dõi sinh trưởng định kỳ theo quy trình vườn bảo tồn.',
      ],
      pestManagement: [
        'Áp dụng biện pháp canh tác sạch và IPM, vệ sinh đồng ruộng hạn chế nấm lá khi độ ẩm cao.',
      ],
      harvestAndProcessing: [
        'Thu hái toàn cây (cành lá, rễ) vào mùa hạ – thu; rửa sạch, cắt đoạn, dùng tươi hoặc phơi/sấy khô.',
      ],
      storageAndLabeling: [
        'Bảo quản nơi khô thoáng, bao bì kín tránh ẩm mốc; gắn nhãn truy xuất nguồn gốc vườn bảo tồn Cao Bằng.',
      ],
    },
    part3: {
      standardRef: 'Tổng hợp Thuyết minh đề tài & Dược điển (Thũng tiết phong / Sarcandra glabra)',
      macroscopic:
        'Thân cành hình trụ nhẵn, đốt phồng rõ, mặt ngoài màu nâu lục đến nâu xám; lá mọc đối hình bầu dục đến ngọn giáo, mép răng cưa nhọn thô; mùi thơm nhẹ đặc trưng, vị đắng cay.',
      microscopic:
        'Thân cấu tạo gỗ đặc trưng không có mạch gỗ thật (đặc điểm nguyên thủy họ Chloranthaceae), nhiều tế bào tiết tinh dầu trong mô mềm vỏ.',
      powder: 'Màu lục xám đến nâu lục, có mảnh biểu bì lá, sợi và tế bào tiết tinh dầu.',
      identification:
        'Định tính coumarin (isofraxidin) và flavonoid (astilbin) bằng sắc ký lớp mỏng hoặc HPLC.',
      qualityMetrics: [
        { label: 'Chiều cao cây trưởng thành', value: '1,0 – 2,0 m' },
        { label: 'Kích thước phiến lá', value: '7–20 × 2–8 cm' },
        { label: 'Mùa hoa / Mùa quả', value: 'T6–T7 / T8–T9' },
        { label: 'Tỷ lệ ra rễ giâm hom (ABT-1)', value: '88,7%' },
        { label: 'Hoạt chất chính', value: 'Sesquiterpen lacton, Coumarin, Flavonoid' },
      ],
      processing: 'Thu hái toàn cây mùa hạ – thu, loại bỏ tạp chất, rửa sạch, cắt đoạn phơi khô.',
      preparation: 'Cắt đoạn 2–3 cm, phơi hoặc sấy nhẹ đến khô giòn.',
      storage: 'Để nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và ẩm mốc.',
      propertiesMeridians: 'Khổ, tân, bình (hơi ấm). Vào kinh Tâm, Can.',
      indications:
        'Hoạt huyết giảm đau, khử phong trừ thấp, thanh nhiệt giải độc, kháng khuẩn tiêu viêm.',
      dosage: '10–30 g/ngày dạng thuốc sắc; dùng ngoài giã đắp hoặc ngâm rượu xoa bóp.',
    },
  },
];
