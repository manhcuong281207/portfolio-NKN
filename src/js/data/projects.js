import prj2Img1 from "../../assets/project/prj2/anh1.png";
import prj2Img2 from "../../assets/project/prj2/anh2.png";
import prj2Img3 from "../../assets/project/prj2/anh3.png";
import prj3Img1 from "../../assets/project/prj3/anh1.png";
import prj3Img2 from "../../assets/project/prj3/anh2.png";
import prj5Img1 from "../../assets/project/prj5/anh1.png";
import prj5Img2 from "../../assets/project/prj5/anh2.png";
import prj6Img1 from "../../assets/project/prj6/anh1.png";
import prj7Img1 from "../../assets/project/prj7/anh1.png";
import prj7Img2 from "../../assets/project/prj7/anh2.png";

/**
 * Dữ liệu phần Academic Projects (#projects) — danh sách bài tập thành phần.
 * Bổ sung ảnh từng bài bằng cách import ảnh ở đầu file rồi gắn vào trường image / images.
 */
export const projectsSection = {
  eyebrow: "Projects",
  title: "Bài tập học phần",
  subtitle:
    "Tổng hợp các bài tập thực hành từ kỹ năng quản lý tệp, khai thác thông tin, ứng dụng AI, hợp tác số đến liêm chính học thuật và tự động hóa.",
  progressBadge: "Tổng quan bài tập",
  progressSuffix: "bài tập đã tóm tắt nội dung chi tiết",
  progressDescription:
    "Bấm vào bất kỳ thẻ bài tập nào để mở trang đọc chi tiết; hình ảnh minh chứng sẽ được cập nhật thêm sau.",
  statusLabels: {
    completed: "Đã hoàn thành",
    comingSoon: "Đang cập nhật",
  },
  mediaPlaceholderPrefix: "Ảnh minh họa",
  detailButtonLabel: "Xem chi tiết bài tập",
  pendingDetailNote: "Nội dung chi tiết sẽ được cập nhật sau.",
  mobileControls: {
    prevLabel: "Bài trước",
    nextLabel: "Bài tiếp theo",
    prevAriaLabel: "Trượt về các bài tập trước",
    nextAriaLabel: "Trượt tới các bài tập tiếp theo",
    regionAriaLabel: "Thanh trượt danh sách bài tập học phần",
  },
  reader: {
    homeLabel: "Về trang chủ",
    homeAriaLabel: "Quay về trang chủ portfolio",
    projectsListLabel: "Danh sách bài tập",
    navAriaLabel: "Thanh chọn bài tập và về trang chủ",
    mobileNavAriaLabel: "Menu chọn bài tập trên di động",
    chooseAssignmentHeading: "Chọn bài tập học phần",
    externalResourceLabel: "Mở tài liệu đính kèm",
    prevLabel: "Bài trước",
    nextLabel: "Bài tiếp theo",
    prevImageLabel: "Ảnh trước",
    nextImageLabel: "Ảnh tiếp theo",
    zoomOpenLabel: "Phóng to để xem chi tiết",
    zoomInLabel: "Phóng to",
    zoomOutLabel: "Thu nhỏ",
    zoomResetLabel: "Khôi phục kích thước 100%",
    closeZoomLabel: "Đóng xem ảnh",
    photoCountSuffix: "ảnh",
    singleImageLabel: "Ảnh minh chứng",
    pendingImageNote: "Ảnh minh họa và minh chứng của bài tập sẽ được bổ sung sau.",
  },
};

export const projects = [
  {
    id: "assignment-01",
    number: "01",
    title: "Máy tính và các thiết bị ngoại vi",
    category: "Bài tập 1",
    description:
      "Thực hành tổ chức không gian lưu trữ an toàn, phân cấp thư mục, sao chép, di chuyển và khôi phục dữ liệu trên Windows File Explorer.",
    image: "",
    imageAlt: "Minh họa Bài tập 1 - Máy tính và các thiết bị ngoại vi",
    status: "completed",
    detailUrl: "",
    evidence: ["File Explorer", "Quản lý tệp & thư mục"],
    details: [
      {
        heading: "Quy trình thực hành quản trị tệp tin & không gian lưu trữ",
        orderedList: [
          {
            label: "Khởi tạo không gian lưu trữ an toàn:",
            text: "Mở File Explorer (Windows + E), truy cập This PC và chọn phân vùng dữ liệu tách biệt ổ hệ thống (D: hoặc E:, dùng thư mục Documents nếu máy chỉ có ổ C:), sau đó tạo thư mục gốc ThucHanh_NguyenKhanhNinh và truy cập vào bên trong.",
          },
          {
            label: "Tạo lập và phân cấp nội dung:",
            text: "Tạo tệp văn bản GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt để thể hiện rõ tính chất tài liệu, đồng thời khởi tạo thư mục con TaiLieu ngay trong thư mục gốc.",
          },
          {
            label: "Điều phối tệp tin giữa các thư mục:",
            text: "Sao chép (Copy & Paste) bằng Ctrl + C và Ctrl + V để nhân bản GhiChuQuanTrong.txt vào thư mục con TaiLieu (giữ nguyên bản gốc bên ngoài). Tiếp theo tạo tệp DiChuyen.txt tại thư mục gốc, rồi dùng Ctrl + X và Ctrl + V chuyển hẳn vào TaiLieu (tệp biến mất khỏi vị trí cũ).",
          },
          {
            label: "Quản trị vòng đời và khôi phục dữ liệu:",
            text: "Xóa mềm tệp GhiChuQuanTrong.txt trong TaiLieu bằng phím Delete (chuyển vào Recycle Bin), xóa vĩnh viễn tệp DiChuyen.txt bằng tổ hợp Shift + Delete (bỏ qua Thùng rác), và thực hiện Restore trong Recycle Bin để khôi phục GhiChuQuanTrong.txt về lại TaiLieu.",
          },
        ],
      },
    ],
  },
  {
    id: "assignment-02",
    number: "02",
    title: "Khai thác dữ liệu và thông tin",
    category: "Bài tập 2",
    description:
      "Tìm kiếm, sàng lọc và đối chiếu thông tin trên 4 nhóm nguồn học thuật và nguồn mở với các toán tử truy vấn nâng cao.",
    image: prj2Img1,
    images: [
      {
        src: prj2Img1,
        alt: "Minh họa Bài tập 2 - Giao diện thiết kế biểu mẫu Đăng ký thành viên CLB học Luật",
        caption: "Giao diện thiết kế biểu mẫu thu thập dữ liệu trên Google Forms",
      },
      {
        src: prj2Img2,
        alt: "Minh họa Bài tập 2 - Chế độ xem trước biểu mẫu Đăng ký thành viên CLB học Luật",
        caption: "Chế độ xem trước và kiểm tra nhập liệu biểu mẫu",
      },
      {
        src: prj2Img3,
        alt: "Minh họa Bài tập 2 - Tab Câu trả lời và liên kết Trang tính trên Google Forms",
        caption: "Quản lý câu trả lời và liên kết dữ liệu sang Trang tính",
      },
    ],
    imageAlt: "Minh họa Bài tập 2 - Khai thác dữ liệu và thông tin",
    status: "completed",
    detailUrl: "",
    evidence: ["Toán tử tìm kiếm", "4 nhóm nguồn tin"],
    details: [
      {
        heading: "Chủ đề mẫu minh họa: Ứng dụng Trí tuệ nhân tạo (AI) trong Giáo dục Đại học",
        paragraphs: [
          "Quá trình thu thập thông tin được triển khai đồng bộ trên 4 nhóm nguồn theo yêu cầu (Cơ sở dữ liệu học thuật, Tạp chí khoa học chuyên ngành, Sách chuyên khảo và Nguồn mở trên internet) kết hợp các toán tử tìm kiếm nâng cao để lọc nhiễu:",
        ],
        table: {
          headers: [
            "Nhóm nguồn tìm kiếm",
            "Công cụ / Nền tảng sử dụng",
            "Chuỗi truy vấn với toán tử nâng cao",
            "Mục đích lọc kết quả",
          ],
          rows: [
            [
              "Cơ sở dữ liệu học thuật",
              "Google Scholar, CSDL thư viện trường (bổ trợ OpenAlex / Semantic Scholar thay thế Microsoft Academic đã ngừng hoạt động)",
              "\"artificial intelligence\" AND \"higher education\" AND (\"systematic review\" OR \"literature review\")",
              "Tìm các bài báo tổng quan có bình duyệt chứa chính xác cụm từ khóa chuyên ngành",
            ],
            [
              "Tạp chí khoa học chuyên ngành",
              "SpringerOpen, ScienceDirect (Elsevier), IEEE Xplore, Taylor & Francis",
              "intitle:\"ChatGPT\" OR intitle:\"artificial intelligence\" AND \"higher education\" -K12",
              "Thu hẹp tiêu đề tập trung vào bậc đại học, loại trừ tài liệu bậc phổ thông (-K12)",
            ],
            [
              "Sách chuyên khảo",
              "Google Books, Thư viện số trường, NXB Pearson",
              "\"Artificial Intelligence\" AND (\"education\" OR \"modern approach\") filetype:pdf",
              "Tìm sách chuyên khảo và tài liệu nền tảng có sẵn bản trích đọc / PDF",
            ],
            [
              "Nguồn mở trên internet",
              "Google Search (tổ chức quốc tế, bách khoa mở, diễn đàn)",
              "site:unesco.org \"generative AI\" \"education\" filetype:pdf",
              "Khoanh vùng báo cáo chính thức từ tên miền tổ chức uy tín (.org, .edu), sau đó mở rộng sang nguồn mở phổ thông để đối chiếu độ tin cậy",
            ],
          ],
        },
      },
    ],
  },
  {
    id: "assignment-03",
    number: "03",
    title: "Tổng quan về trí tuệ nhân tạo",
    category: "Bài tập 3",
    description:
      "Thử nghiệm quy trình 3 cấp độ Prompt (cơ bản, cải tiến, nâng cao) trên 3 tác vụ học tập cốt lõi và so sánh chất lượng đầu ra từ AI.",
    image: prj3Img1,
    images: [
      {
        src: prj3Img1,
        alt: "Minh họa Bài tập 3 - Thử nghiệm prompt cấu trúc chi tiết trên ChatGPT",
        caption: "Prompt chi tiết 5 yêu cầu trên ChatGPT kèm kết quả đầu ra có cấu trúc",
      },
      {
        src: prj3Img2,
        alt: "Minh họa Bài tập 3 - Nhập prompt tạo bố cục trực quan trên DreaminaAI",
        caption: "Thực hành nhập prompt gợi ý bố cục trên công cụ AI Dreamina",
      },
    ],
    imageAlt: "Minh họa Bài tập 3 - Tổng quan về trí tuệ nhân tạo",
    status: "completed",
    detailUrl: "",
    evidence: ["Prompt Engineering", "Role + CoT + Few-shot"],
    details: [
      {
        heading: "1. Quy trình thực nghiệm và cấu trúc 3 cấp độ Prompt",
        paragraphs: [
          "Thử nghiệm được triển khai đồng nhất trên cùng một công cụ AI (như ChatGPT) đối với 3 tác vụ cốt lõi: tóm tắt tài liệu học thuật, giải thích khái niệm phức tạp và tạo bộ câu hỏi ôn tập. Mỗi tác vụ trải qua 3 phiên bản nâng cấp liên tiếp:",
        ],
        list: [
          {
            label: "Phiên bản 1 – Prompt cơ bản:",
            text: "Câu lệnh ngắn gọn, chỉ nêu yêu cầu chung, không kèm ngữ cảnh hay ràng buộc đầu ra.",
          },
          {
            label: "Phiên bản 2 – Prompt cải tiến:",
            text: "Bổ sung mục tiêu cụ thể, đối tượng người đọc, giới hạn độ dài và định dạng trình bày rõ ràng.",
          },
          {
            label: "Phiên bản 3 – Prompt nâng cao:",
            text: "Tích hợp các kỹ thuật Prompt Engineering chuyên sâu gồm đóng vai (Role Prompting), suy luận từng bước (Chain-of-Thought) và cung cấp ví dụ mẫu (Few-shot Examples).",
          },
        ],
      },
      {
        heading: "2. Tác vụ 1: Tóm tắt một bài đọc / tài liệu học thuật",
        table: {
          headers: [
            "Cấp độ",
            "Nội dung Prompt sử dụng",
            "Đặc điểm kết quả đầu ra từ AI",
            "Đánh giá mức độ hữu ích",
          ],
          rows: [
            [
              "Cơ bản",
              "\"Hãy tóm tắt bài báo khoa học về kiến trúc Microservices này cho tôi: [Dán văn bản].\"",
              "Xuất ra một đoạn văn dài dàn trải, liệt kê lại nhiều chi tiết phụ, thiếu cấu trúc phân mục và khó nắm bắt luận điểm chính.",
              "Thấp – Mất thời gian đọc lại để tự lọc ý trọng tâm.",
            ],
            [
              "Cải tiến",
              "\"Hãy tóm tắt tài liệu dưới đây dành cho sinh viên Công nghệ thông tin trong tối đa 250 từ. Trình bày theo 4 mục: (1) Mục tiêu nghiên cứu, (2) Phương pháp tiếp cận, (3) Kết quả chính, (4) Hạn chế. Không suy diễn ngoài văn bản: [Dán văn bản].\"",
              "Trình bày gọn gàng theo đúng 4 gạch đầu dòng, đúng giới hạn độ dài, bám sát nội dung gốc và dễ ôn tập.",
              "Khá cao – Đáp ứng tốt nhu cầu đọc hiểu nhanh và ghi chép.",
            ],
            [
              "Nâng cao (Role + CoT)",
              "\"Đóng vai một giảng viên Kỹ thuật phần mềm hướng dẫn sinh viên làm tổng quan tài liệu. Hãy thực hiện từng bước: Bước 1 – Xác định bài toán cốt lõi và đóng góp mới của tác giả; Bước 2 – Trích xuất tối đa 3 ưu điểm và 3 thách thức kỹ thuật kèm bằng chứng trong bài; Bước 3 – Tổng hợp thành bảng 2 cột (Khía cạnh | Nội dung cốt lõi) và đề xuất 2 câu hỏi phản biện để thảo luận trên lớp. Văn bản: [Dán văn bản].\"",
              "Đầu ra có chiều sâu phân tích, tách bạch rõ luận cứ – thách thức dưới dạng bảng trực quan và gợi mở tư duy phản biện học thuật.",
              "Rất cao – Phục vụ trực tiếp cho báo cáo nghiên cứu và thảo luận chuyên sâu.",
            ],
          ],
        },
      },
      {
        heading: "Tác vụ 2: Giải thích một khái niệm phức tạp (JWT Authentication)",
        table: {
          headers: [
            "Cấp độ",
            "Nội dung Prompt sử dụng",
            "Đặc điểm kết quả đầu ra từ AI",
            "Đánh giá mức độ hữu ích",
          ],
          rows: [
            [
              "Cơ bản",
              "\"Giải thích khái niệm JWT Authentication là gì?\"",
              "Đưa ra định nghĩa lý thuyết khô khan với nhiều thuật ngữ mật mã học (HMAC, Base64URL, stateless), khó hình dung luồng chạy thực tế.",
              "Thấp – Người mới dễ bị ngợp bởi thuật ngữ chuyên môn.",
            ],
            [
              "Cải tiến",
              "\"Giải thích cơ chế xác thực JWT cho sinh viên năm 2 mới học lập trình backend. Sử dụng một phép ẩn dụ đời thường, liệt kê cấu trúc 3 phần của JWT và trình bày ngắn gọn luồng đăng nhập trong 5 bước.\"",
              "Dễ hiểu hơn nhờ ví dụ so sánh (như vé vào cổng có đóng dấu bảo mật), tách rõ Header – Payload – Signature và mô tả được luồng đi cơ bản.",
              "Cao – Nắm bắt nhanh bản chất hoạt động chỉ sau một lần đọc.",
            ],
            [
              "Nâng cao (Role + CoT + Few-shot)",
              "\"Đóng vai một Kỹ sư Hệ thống (Senior Backend Engineer) đang kèm cặp thực tập sinh. Hãy giải thích cơ chế Access Token kết hợp Refresh Token theo trình tự tư duy từng bước: (1) Tại sao chỉ dùng 1 token lại rủi ro? (2) Vẽ sơ đồ luồng văn bản giữa Client – Server khi token hết hạn; (3) Nêu 2 lỗi bảo mật phổ biến và cách phòng tránh. Trình bày phần lỗi theo mẫu sau — Ví dụ mẫu: [Lỗi: Lưu JWT trong localStorage dễ dính XSS | Giải pháp: Lưu trong HttpOnly, Secure Cookie].\"",
              "Giải thích tường minh nguyên nhân gốc rễ, có sơ đồ luồng từng bước rõ ràng và danh sách lỗi bảo mật nhất quán theo đúng định dạng ví dụ mẫu.",
              "Rất cao – Chuyển hóa kiến thức lý thuyết thành năng lực ứng dụng thực tế.",
            ],
          ],
        },
      },
      {
        heading: "Tác vụ 3: Tạo bộ câu hỏi ôn tập cho một chủ đề",
        table: {
          headers: [
            "Cấp độ",
            "Nội dung Prompt sử dụng",
            "Đặc điểm kết quả đầu ra từ AI",
            "Đánh giá mức độ hữu ích",
          ],
          rows: [
            [
              "Cơ bản",
              "\"Tạo cho tôi 10 câu hỏi ôn tập về chuẩn hóa cơ sở dữ liệu và Transaction.\"",
              "Câu hỏi chủ yếu ở mức nhớ định nghĩa đơn thuần (\"1NF là gì?\"), thiếu đáp án chi tiết và không có bài tập tình huống.",
              "Trung bình thấp – Chưa sát cấu trúc đề thi đại học.",
            ],
            [
              "Cải tiến",
              "\"Tạo bộ 6 câu hỏi trắc nghiệm (4 lựa chọn A–D) về chuẩn hóa 1NF–3NF và tính chất ACID. Phân bổ gồm 2 câu nhận biết, 2 câu thông hiểu và 2 câu vận dụng. Đặt phần đáp án và giải thích ngắn gọn ở cuối bài.\"",
              "Câu hỏi có phân tầng độ khó rõ ràng, tách riêng phần đáp án giúp người học tự kiểm tra kiến thức hiệu quả.",
              "Cao – Dùng được ngay để tự luyện tập trước kỳ thi.",
            ],
            [
              "Nâng cao (Role + Few-shot + CoT)",
              "\"Đóng vai giảng viên ra đề thi cuối kỳ môn Hệ quản trị Cơ sở dữ liệu. Hãy biên soạn 5 câu hỏi tình huống ứng dụng về 3NF và ACID theo thang Bloom (mức Vận dụng – Phân tích). Với mỗi câu, hãy suy luận nội bộ để đảm bảo các phương án nhiễu đều hợp lý nhưng chỉ có 1 đáp án đúng duy nhất. Định dạng theo mẫu: [Câu hỏi tình huống] -> [4 lựa chọn A–D] -> [Đáp án đúng] -> [Giải thích lý do đúng và phân tích vì sao 3 phương án còn lại sai].\"",
              "Sinh ra các câu hỏi tình huống thực tế (lỗi dị thường cập nhật, mất nhất quán giao dịch), phương án nhiễu sắc bén và lời giải phân tích sâu từng bẫy kiến thức.",
              "Rất cao – Mô phỏng sát đề thi đánh giá năng lực và lấp lỗ hổng tư duy.",
            ],
          ],
        },
      },
    ],
  },
  {
    id: "assignment-04",
    number: "04",
    title: "Giao tiếp và hợp tác trong môi trường số",
    category: "Bài tập 4",
    description:
      "Vận hành hệ sinh thái 4 công cụ cộng tác trực tuyến (Trello, Google Docs, Google Drive, Discord), nhật ký 1 tuần và giải pháp xử lý xung đột nhóm.",
    image: "",
    imageAlt: "Minh họa Bài tập 4 - Giao tiếp và hợp tác trong môi trường số",
    status: "completed",
    detailUrl: "",
    evidence: ["Trello & Discord", "Google Workspace"],
    details: [
      {
        heading: "1. Bối cảnh dự án nhỏ, vai trò cá nhân và hệ sinh thái công cụ",
        list: [
          {
            label: "Bối cảnh dự án nhỏ:",
            text: "Nhóm 4–5 thành viên triển khai thiết kế đặc tả và xây dựng nguyên mẫu nền tảng web chia sẻ tài liệu học tập cho sinh viên trong thời gian 1 tuần (Sprint 1).",
          },
          {
            label: "Vai trò cá nhân:",
            text: "Phụ trách thiết kế cấu trúc cơ sở dữ liệu, soạn thảo tài liệu đặc tả chức năng (SRS) phần quản lý tài liệu và điều phối tiến độ kiểm thử nội bộ.",
          },
        ],
        table: {
          headers: [
            "Nhóm công cụ",
            "Công cụ sử dụng",
            "Mục đích triển khai trong dự án",
            "Thao tác thiết lập & sử dụng của cá nhân",
          ],
          rows: [
            [
              "Quản lý dự án",
              "Trello (hoặc ClickUp)",
              "Theo dõi tiến độ theo bảng Kanban (Backlog -> To Do -> In Progress -> Review -> Done)",
              "Tự tạo thẻ công việc phụ trách, gán nhãn ưu tiên, thiết lập hạn chót (deadline), gắn checklist con và cập nhật trạng thái hằng ngày.",
            ],
            [
              "Soạn thảo cộng tác",
              "Google Docs",
              "Đồng biên tập báo cáo đặc tả, phân tích yêu cầu và kịch bản kiểm thử",
              "Soạn thảo trực tiếp phần nội dung được giao, bật chế độ Suggesting (Đề xuất chỉnh sửa) khi góp ý cho thành viên, phản hồi bình luận (Comment) và kiểm soát lịch sử phiên bản.",
            ],
            [
              "Lưu trữ & chia sẻ tệp",
              "Google Drive",
              "Kho lưu trữ tập trung cho sơ đồ hệ thống, tài liệu tham khảo và sản phẩm bàn giao",
              "Thiết lập cây thư mục phân cấp chuẩn, đặt tên tệp kèm mã phiên bản (v1.0, v1.1), cấu hình phân quyền truy cập (Viewer / Commenter / Editor).",
            ],
            [
              "Giao tiếp nhóm",
              "Discord (hoặc Microsoft Teams)",
              "Trao đổi nhanh, họp ngắn đầu ngày (Daily Stand-up) và xử lý vướng mắc kỹ thuật",
              "Phân tách kênh theo chủ đề (#thong-bao, #thao-luan-tai-lieu, #hop-nhom), chủ động gắn thẻ thành viên liên quan khi cần chốt phương án và tổng hợp biên bản sau họp.",
            ],
          ],
        },
      },
      {
        heading: "2. Nhật ký phối hợp và đóng góp cá nhân (1 tuần)",
        table: {
          headers: [
            "Thời gian",
            "Nhiệm vụ cá nhân thực hiện",
            "Công cụ tương tác",
            "Minh chứng đóng góp cụ thể (Gắn tên tài khoản cá nhân)",
          ],
          rows: [
            [
              "Ngày 1–2 (Khởi động & lập kế hoạch)",
              "Tạo cấu trúc thư mục dự án, chia nhỏ đầu việc cá nhân và thống nhất quy ước làm việc.",
              "Trello, Google Drive, Discord",
              "Khởi tạo 4 thẻ việc trên Trello gắn avatar/tên tài khoản cá nhân; tạo cây thư mục 01_KeHoach, 02_TaiLieuDacTa, 03_ThietKe, 04_MinhChung trên Google Drive; đăng tin nhắn chốt quy ước đặt tên tệp trên kênh #thong-bao của Discord.",
            ],
            [
              "Ngày 3–4 (Triển khai nội dung chính)",
              "Soạn thảo tài liệu đặc tả chức năng và tải sơ đồ cơ sở dữ liệu lên kho lưu trữ chung.",
              "Google Docs, Google Drive, Trello",
              "Dữ liệu Version History trên Google Docs ghi nhận trực tiếp các phiên đóng góp nội dung mang tên tài khoản cá nhân; tải lên tệp ERD_HeThong_v1.0.png vào thư mục 03_ThietKe; kéo 2 thẻ Trello sang cột In Progress.",
            ],
            [
              "Ngày 5 (Rà soát chéo & thảo luận)",
              "Phản biện chéo nội dung với thành viên khác và xử lý xung đột yêu cầu giao diện – dữ liệu.",
              "Google Docs, Discord",
              "Để lại 6 bình luận góp ý (Comment) và đề xuất chỉnh sửa (Suggesting) trên phần viết của đồng đội; mở luồng thảo luận (Thread) trên Discord để thống nhất lại trường dữ liệu còn thiếu.",
            ],
            [
              "Ngày 6–7 (Hoàn thiện & bàn giao)",
              "Cập nhật phiên bản cuối, đóng gói tệp bàn giao và nghiệm thu công việc cá nhân.",
              "Trello, Google Docs, Google Drive",
              "Tải lên bản hoàn thiện DacTaChucNang_Final_v2.0.pdf, xử lý toàn bộ Comment (Resolve), hoàn tất 100% checklist và chuyển toàn bộ thẻ cá nhân sang cột Done trên Trello.",
            ],
          ],
        },
      },
      {
        heading: "3. Phân tích hiệu quả công cụ, thách thức và giải pháp",
        table: {
          headers: [
            "Thách thức gặp phải",
            "Nguyên nhân",
            "Giải pháp cá nhân đã áp dụng",
            "Kết quả đạt được",
          ],
          rows: [
            [
              "1. Thông báo trôi tin và phản hồi chậm",
              "Thành viên trao đổi nhiều chủ đề chồng chéo trong cùng một kênh chat, lệch khung giờ trực tuyến.",
              "Chủ động tạo Thread riêng cho từng đầu việc trên Discord, tóm tắt câu hỏi ngắn gọn kèm gắn thẻ đúng người phụ trách và chốt mốc thời gian cần phản hồi.",
              "Rút ngắn thời gian chờ xác nhận từ hơn nửa ngày xuống còn 1–2 giờ.",
            ],
            [
              "2. Chồng chéo định dạng và xóa nhầm ý trên tài liệu chung",
              "Nhiều thành viên chỉnh sửa trực tiếp cùng lúc ở chế độ Editing mà không ghi chú lý do.",
              "Đề xuất nhóm chuyển sang dùng chế độ Suggesting khi sửa phần của người khác và đặt tên phiên bản cột mốc trong Version History.",
              "Bảo toàn toàn bộ nội dung gốc, dễ dàng đối chiếu và thống nhất trước khi phê duyệt.",
            ],
            [
              "3. Tệp đính kèm lưu rời rạc, khó tìm lại bản mới nhất",
              "Một số thành viên gửi thẳng tệp qua khung chat thay vì đưa vào thư mục chung.",
              "Tổng hợp lại các tệp vào đúng thư mục con trên Google Drive theo quy tắc TenTaiLieu_vX.Y, đồng thời gắn trực tiếp liên kết (link) tài liệu vào từng thẻ Trello tương ứng.",
              "Mọi thành viên truy cập đúng bản mới nhất chỉ sau một cú nhấp chuột.",
            ],
          ],
        },
      },
    ],
  },
  {
    id: "assignment-05",
    number: "05",
    title: "Sáng tạo nội dung số",
    category: "Bài tập 5",
    description:
      "Kết hợp đa công cụ AI (Gemini, ChatGPT, DALL-E 3, Canva AI) sản xuất Infographic \"Văn hóa ứng xử & Trách nhiệm của sinh viên trong môi trường số\".",
    image: prj5Img1,
    images: [
      {
        src: prj5Img1,
        alt: "Minh họa Bài tập 5 - Sản phẩm ảnh minh họa công dân số tạo bằng AI trên OpenArt",
        caption: "Ảnh minh họa chủ đề công dân số trách nhiệm tạo bằng AI",
      },
      {
        src: prj5Img2,
        alt: "Minh họa Bài tập 5 - Giao diện thiết lập prompt tạo ảnh AI trên OpenArt",
        caption: "Thiết lập câu lệnh (prompt) và thông số tạo ảnh trên OpenArt",
      },
    ],
    imageAlt: "Minh họa Bài tập 5 - Sáng tạo nội dung số",
    status: "completed",
    detailUrl: "",
    evidence: ["Infographic", "Đa công cụ AI"],
    details: [
      {
        heading: "1. Quy trình ứng dụng đa công cụ AI và so sánh kết quả",
        paragraphs: [
          "Quá trình sản xuất kết hợp đồng thời 3 nhóm công cụ AI tạo sinh (tạo văn bản, tạo hình ảnh và hỗ trợ thiết kế) nhằm tối ưu từ khâu lên ý tưởng đến hoàn thiện ấn phẩm:",
        ],
        table: {
          headers: [
            "Nhóm công cụ",
            "Công cụ sử dụng",
            "Prompt cốt lõi đã dùng",
            "So sánh kết quả thô giữa các công cụ AI",
            "Cách cá nhân chỉnh sửa & tích hợp",
          ],
          rows: [
            [
              "AI tạo văn bản",
              "Google Gemini & ChatGPT",
              "\"Xây dựng nội dung Infographic gồm 5 nguyên tắc cốt lõi về văn hóa ứng xử và trách nhiệm của sinh viên Việt Nam trong môi trường số. Mỗi nguyên tắc gồm tiêu đề ngắn dưới 7 từ và giải thích hành động thực tế dưới 25 từ, văn phong hiện đại, tránh giáo điều.\"",
              "ChatGPT chia cấu trúc sắc gọn, ngôn từ súc tích nhưng ví dụ còn mang tính chung chung. Google Gemini bám sát bối cảnh sinh viên Việt Nam hơn (nhắc đến bình luận trên hội nhóm confession, chia sẻ tin chưa kiểm chứng, ứng xử trong lớp học trực tuyến) nhưng câu chữ hơi dài.",
              "Chọn các tình huống thực tiễn từ Gemini, biên tập lại theo nhịp câu ngắn gọn của ChatGPT; tự Việt hóa các cụm từ mang tính khẩu hiệu thành hành động cụ thể dễ áp dụng hàng ngày.",
            ],
            [
              "AI tạo hình ảnh",
              "DALL-E 3 (đối chiếu với Midjourney)",
              "\"Flat vector illustration of diverse university students communicating respectfully online, laptop and smartphone with speech bubbles containing checkmarks and shields, warm teal and navy blue palette, minimalist modern editorial style, solid white background, no text.\"",
              "DALL-E 3 tuân thủ sát yêu cầu không chèn chữ, tách nền trắng sạch và thể hiện đúng biểu tượng thông điệp (dấu kiểm chứng, lá chắn, bong bóng thoại văn minh). Midjourney tạo bố cục giàu chiều sâu nghệ thuật hơn nhưng khó giữ đồng nhất nét vẽ xuyên suốt 5 khung minh họa nhỏ.",
              "Chọn bộ 5 hình minh họa phẳng từ DALL-E 3 để đảm bảo tính đồng bộ thị giác trên toàn Infographic; loại bỏ chi tiết thừa bằng công cụ xóa nền và xuất độ phân giải cao.",
            ],
            [
              "AI hỗ trợ thiết kế",
              "Canva AI (Magic Design & Magic Expand)",
              "Nhập bộ văn bản đã biên tập cùng 5 ảnh minh họa vào Magic Design để đề xuất bố cục Infographic dọc, kết hợp Magic Expand mở rộng nền cho khu vực tiêu đề chính.",
              "Magic Design dựng nhanh hệ thống lưới 5 khối rõ ràng, rút ngắn đáng kể thời gian căn bố cục sơ bộ; tuy nhiên phông chữ mặc định chưa tối ưu dấu tiếng Việt và khoảng trắng giữa các khối còn hẹp khi xem trên màn hình nhỏ.",
              "Chuyển sang hệ phông chữ hỗ trợ tiếng Việt (Be Vietnam Pro / Plus Jakarta Sans), chuẩn hóa bảng màu 3 sắc độ (Xanh navy – Xanh ngọc – Trắng kem), điều chỉnh lại kích cỡ phân cấp tiêu đề và bổ sung phần ghi nguồn ở chân trang.",
            ],
          ],
        },
      },
      {
        heading: "2. Sản phẩm cuối cùng: 5 Nguyên tắc Ứng xử Văn minh & Trách nhiệm Số",
        orderedList: [
          {
            label: "Giao tiếp văn minh, tôn trọng khác biệt:",
            text: "Giữ thái độ lịch sự trong bình luận, email giảng viên và nhóm học tập; tranh luận dựa trên luận cứ, nói không với công kích cá nhân và bắt nạt trực tuyến (cyberbullying).",
          },
          {
            label: "Kiểm chứng thông tin trước khi chia sẻ:",
            text: "Đối chiếu nguồn tin chính thống trước khi nhấn thích, bình luận hay phát tán bài đăng; không tiếp tay cho tin giả, tin giật gân gây hoang mang cộng đồng.",
          },
          {
            label: "Bảo vệ quyền riêng tư của bản thân và người khác:",
            text: "Không tự ý đăng tải ảnh, tin nhắn riêng tư hay thông tin cá nhân của bạn bè, giảng viên khi chưa được đồng ý; chủ động thiết lập bảo mật tài khoản.",
          },
          {
            label: "Tôn trọng bản quyền và liêm chính số:",
            text: "Luôn trích dẫn nguồn gốc hình ảnh, tài liệu, mã nguồn khi sử dụng lại; không sao chép nội dung đạo văn hay lạm dụng công cụ số để gian lận học thuật.",
          },
          {
            label: "Chủ động xây dựng dấu chân số tích cực:",
            text: "Ý thức rằng mọi phát ngôn trên mạng đều để lại dấu vết lâu dài; ưu tiên chia sẻ tri thức, đóng góp giá trị cho cộng đồng học thuật và nghề nghiệp tương lai.",
          },
        ],
      },
      {
        heading: "Tiến trình tinh lọc qua các phiên bản (V1 -> V3)",
        list: [
          {
            label: "Phiên bản V1 (Bản thảo thô từ AI):",
            text: "Ghép trực tiếp nội dung văn bản gợi ý và ảnh minh họa sơ khai trên khung tự động của Canva AI; mật độ chữ còn dày, cách diễn đạt vẫn hơi khuôn mẫu và chưa tạo được điểm neo thị giác.",
          },
          {
            label: "Phiên bản V2 (Biên tập nội dung & đồng bộ hình ảnh):",
            text: "Rút gọn 30% số từ thừa để tăng độ thoáng, thay mới 2 hình ảnh bị lỗi chi tiết tay/màn hình laptop, đồng thời thống nhất tông màu và kích thước biểu tượng cho cả 5 mục.",
          },
          {
            label: "Phiên bản V3 (Sản phẩm hoàn thiện – Dấu ấn sáng tạo cá nhân):",
            text: "Thiết kế thêm khung tiêu điểm \"Quy tắc 3 giây trước khi bấm Đăng\" ở cuối Infographic (Đúng sự thật không? – Có làm tổn thương ai không? – Có tự tin để giảng viên/nhà tuyển dụng đọc không?) do cá nhân tự đề xuất, đồng thời sắp xếp lại trình tự 5 nguyên tắc từ phạm vi giao tiếp cá nhân đến trách nhiệm với cộng đồng số.",
          },
        ],
      },
      {
        heading: "3. Phân tích vai trò của AI trong quá trình sáng tạo nội dung",
        list: [
          {
            label: "Những phần AI làm tốt và phần còn hạn chế:",
            text: "AI tạo sinh vượt trội ở tốc độ khởi tạo ý tưởng, tổng hợp lý thuyết và tạo tài nguyên đồ họa đồng bộ. Tuy nhiên, AI vẫn hạn chế trong việc nắm bắt sắc thái văn hóa giao tiếp của sinh viên Việt Nam, thỉnh thoảng tạo hình ảnh sai chi tiết nhỏ và không tự đánh giá được trải nghiệm đọc thực tế.",
          },
          {
            label: "Cách AI thay đổi quy trình sáng tạo cá nhân:",
            text: "Quy trình dịch chuyển từ \"tự làm thủ công mọi khâu\" sang \"định hướng ý tưởng -> tạo phương án nhanh bằng AI -> sàng lọc, biên tập sâu và bổ sung thông điệp cá nhân\", giúp tăng tốc độ sản xuất nhưng vẫn giữ chiều sâu nội dung.",
          },
          {
            label: "Các vấn đề đạo đức cần cân nhắc:",
            text: "Không dùng câu lệnh mô phỏng phong cách riêng của họa sĩ cụ thể gây xâm phạm bản quyền, kiểm duyệt hình ảnh AI sinh ra để tránh định kiến, kiểm chứng mọi dẫn chiếu pháp lý/quy tắc ứng xử và ghi chú minh bạch các công cụ AI đã hỗ trợ ở chân Infographic.",
          },
        ],
      },
    ],
  },
  {
    id: "assignment-06",
    number: "06",
    title: "An toàn và liêm chính học thuật trong môi trường số",
    category: "Bài tập 6",
    description:
      "Tổng hợp 4 trụ cột chính sách sử dụng AI tại đại học Việt Nam, thực hành nhiệm vụ học thuật có trách nhiệm và phân tích ranh giới đạo đức.",
    image: prj6Img1,
    images: [
      {
        src: prj6Img1,
        alt: "Minh họa Bài tập 6 - Văn hóa ứng xử và trách nhiệm của sinh viên trong môi trường số",
        caption: "Nội dung chuẩn mực ứng xử, bảo vệ thông tin và tôn trọng bản quyền số",
      },
    ],
    imageAlt:
      "Minh họa Bài tập 6 - An toàn và liêm chính học thuật trong môi trường số",
    status: "completed",
    detailUrl: "",
    evidence: ["Chính sách AI", "Liêm chính học thuật"],
    details: [
      {
        heading: "1. Nghiên cứu chính sách sử dụng AI tại các trường đại học ở Việt Nam",
        paragraphs: [
          "Qua tổng hợp hướng dẫn học thuật của các trường đại học lớn tại Việt Nam (như hệ thống hướng dẫn dùng AI tạo sinh trong đào tạo và nghiên cứu của ĐHQG Hà Nội và các trường đại học khối kỹ thuật – công nghệ), chính sách chung xoay quanh 4 trụ cột cốt lõi:",
        ],
        list: [
          {
            label: "Khuyến khích có điều kiện:",
            text: "Công nhận AI là công cụ hỗ trợ học tập (gợi ý cấu trúc, luyện tập khái niệm, rà soát ngữ pháp, hỗ trợ gỡ lỗi mã nguồn) khi giảng viên bộ môn cho phép.",
          },
          {
            label: "Nghiêm cấm sao chép và mạo danh trí tuệ:",
            text: "Việc nộp nguyên văn bài luận, báo cáo, hoặc lời giải do AI sinh ra mà không có đóng góp trí tuệ thực chất được xem là hành vi gian lận học thuật (đạo văn).",
          },
          {
            label: "Yêu cầu minh bạch hóa (Disclosure):",
            text: "Sinh viên phải ghi rõ tên công cụ AI, mục đích sử dụng và phạm vi hỗ trợ trong phần phụ lục hoặc mục trích dẫn của sản phẩm nộp.",
          },
          {
            label: "Trách nhiệm giải trình thuộc về người học:",
            text: "Sinh viên chịu trách nhiệm hoàn toàn đối với mọi sai lệch dữ liệu, trích dẫn giả (hallucinated citations) hoặc vi phạm bản quyền xuất hiện trong bài làm.",
          },
        ],
      },
      {
        heading: "2. Thực hành nhiệm vụ học thuật có trách nhiệm với AI",
        paragraphs: [
          "Nhiệm vụ học thuật lựa chọn: Viết bài tiểu luận ngắn (1.200 từ) phân tích cơ hội và rủi ro của AI trong quy trình kiểm thử phần mềm tự động.",
        ],
        table: {
          headers: [
            "Giai đoạn",
            "Thao tác thực hiện & Prompt sử dụng",
            "Đầu ra từ AI",
            "Cách cá nhân đánh giá, kiểm chứng và tích hợp",
          ],
          rows: [
            [
              "1. Gợi mở khung lập luận",
              "\"Gợi ý 4 góc nhìn tranh luận chính (gồm lợi ích kỹ thuật và rủi ro vận hành) khi áp dụng AI vào kiểm thử phần mềm tự động.\"",
              "Đề xuất 4 nhánh: tăng độ phủ test case, giảm chi phí hồi quy, rủi ro dương tính giả và bài toán bảo mật mã nguồn.",
              "Giữ lại 3 nhánh phù hợp nhất với phạm vi đề bài; tự bổ sung thêm góc nhìn \"phụ thuộc dữ liệu huấn luyện lịch sử\" từ tài liệu môn học.",
            ],
            [
              "2. Kiểm chứng tài liệu",
              "\"Liệt kê các khái niệm cốt lõi cần làm rõ khi phân tích rủi ro bảo mật trong kiểm thử có AI hỗ trợ (không tạo trích dẫn bài báo).\"",
              "Đưa ra danh mục khái niệm: rò rỉ dữ liệu nhạy cảm, mô hình hộp đen (black-box), độ trễ kiểm duyệt.",
              "Tự tra cứu bài báo khoa học thực trên Google Scholar và IEEE Xplore để dẫn chứng cho từng khái niệm; tuyệt đối không dùng nguồn do AI tự sinh.",
            ],
            [
              "3. Biên tập ngôn ngữ",
              "\"Rà soát lỗi diễn đạt, lặp từ và tính mạch lạc của đoạn văn do tôi tự viết dưới đây, giữ nguyên luận điểm gốc: [Dán bản nháp cá nhân].\"",
              "Gợi ý rút gọn 3 câu văn dài và đề xuất từ nối học thuật mạch lạc hơn.",
              "Chọn lọc các gợi ý diễn đạt phù hợp với văn phong cá nhân; tự viết lại đoạn kết nối để giữ mạch tư duy xuyên suốt.",
            ],
          ],
        },
      },
      {
        heading: "3. Phân tích các vấn đề đạo đức cốt lõi trong học thuật",
        orderedList: [
          {
            label: "Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật:",
            text: "Điểm phân định nằm ở chủ thể tư duy. Sử dụng AI để giải thích khái niệm khó, phản biện dàn ý, kiểm tra lỗi chính tả là hỗ trợ hợp lý. Ngược lại, dùng AI viết hộ bài luận, giải hộ bài thi, bịa số liệu khảo sát hoặc che giấu việc sử dụng AI vượt mức cho phép của giảng viên là gian lận học thuật.",
          },
          {
            label: "Quyền sở hữu trí tuệ và trích dẫn:",
            text: "AI không phải là tác giả có tư cách pháp lý và thường tái tổ hợp tri thức từ dữ liệu huấn luyện khổng lồ mà không hiển thị đầy đủ nguồn gốc. Do đó, người học không được nhận vơ nội dung AI tạo ra là tác phẩm gốc của mình, đồng thời phải truy về tài liệu nguyên thủy để trích dẫn chính xác.",
          },
          {
            label: "Tác động đến quá trình học tập và phát triển kỹ năng:",
            text: "Lạm dụng AI như \"lối tắt\" sẽ làm thui chột kỹ năng đọc sâu, năng lực lập luận độc lập và khả năng giải quyết vấn đề khi không có công cụ hỗ trợ. Sử dụng AI như một người gia sư hỏi – đáp ngược lại giúp đào sâu hiểu biết và đẩy nhanh tốc độ tự học.",
          },
        ],
      },
    ],
  },
  {
    id: "assignment-07",
    number: "07",
    title: "AI trong lĩnh vực kinh tế và luật",
    category: "Bài tập 7",
    description:
      "Thiết kế và tự động hóa quy trình chào mừng thành viên CLB sinh viên (Google Forms → Gmail qua Zapier) kèm ánh xạ dữ liệu động và ý tưởng mở rộng.",
    image: prj7Img1,
    images: [
      {
        src: prj7Img1,
        alt: "Minh họa Bài tập 7 - Cấu hình gửi Gmail tự động từ Google Forms trên Zapier",
        caption: "Cấu hình hành động Gmail Send Email và ánh xạ dữ liệu từ Google Forms",
      },
      {
        src: prj7Img2,
        alt: "Minh họa Bài tập 7 - Kiểm thử trigger Google Forms New Form Response trên Zapier",
        caption: "Thiết lập và kiểm thử trigger New Form Response trên Zapier",
      },
    ],
    imageAlt: "Minh họa Bài tập 7 - AI trong lĩnh vực kinh tế và luật",
    status: "completed",
    detailUrl: "",
    evidence: ["Zapier Automation", "Google Forms → Gmail"],
    details: [
      {
        heading: "1. Kiến trúc và quy trình thiết lập Zap (Google Forms -> Gmail)",
        paragraphs: [
          "Tình huống thực tế: Với vai trò trưởng một câu lạc bộ sinh viên, việc kiểm tra thủ công từng lượt điền đơn và gửi email xác nhận chào mừng gây tốn thời gian, dễ phản hồi chậm hoặc gửi nhầm địa chỉ. Quy trình tự động hóa kết nối trực tiếp Google Forms và Gmail qua Zapier giúp xử lý tức thời ngay khi có đăng ký mới.",
        ],
        callout: {
          title: "Luồng xử lý tự động",
          lines: [
            "[Thành viên điền Google Form] -> [Trigger: New Form Response] -> [Zapier xử lý & ánh xạ biến] -> [Action: Gmail Send Email] -> [Hộp thư thành viên mới]",
          ],
        },
        table: {
          headers: [
            "Giai đoạn",
            "Bước cấu hình thực hiện",
            "Tham số thiết lập chính",
          ],
          rows: [
            [
              "Bước 1: Chuẩn bị",
              "Tạo tài khoản miễn phí tại zapier.com và thiết kế biểu mẫu Đơn đăng ký thành viên CLB trên Google Forms (gồm các trường bắt buộc: Họ và tên, Email sinh viên, Lớp/Khoa, Ban chuyên môn quan tâm).",
              "Kết nối sẵn bảng tính Google Sheets lưu trữ phản hồi và điền trước 1 bản ghi thử nghiệm để làm dữ liệu kiểm thử.",
            ],
            [
              "Bước 2: Cấu hình Trigger (Kích hoạt)",
              "Chọn App: Google Forms -> Trigger Event: New Form Response. Đăng nhập và cấp quyền tài khoản Google, sau đó chọn đúng biểu mẫu đăng ký của CLB.",
              "Chạy Test Trigger để Zapier đọc thành công bản ghi mẫu cùng đầy đủ tên các trường dữ liệu (Họ và tên, Email, Ban chuyên môn).",
            ],
            [
              "Bước 3: Cấu hình Action (Hành động)",
              "Chọn App: Gmail -> Action Event: Send Email. Kết nối tài khoản Gmail chính thức của CLB/trường CLB và ánh xạ dữ liệu động (Dynamic Mapping) vào mẫu thư.",
              "To: {{Email sinh viên}} (lấy từ Form) | Subject: [CLB Sinh Viên] Chào mừng {{Họ và tên}} gia nhập cùng chúng mình! | Body Type: Plain / HTML (kèm nội dung cá nhân hóa).",
            ],
            [
              "Bước 4: Kiểm thử & Xuất bản",
              "Chạy Test Action để gửi thử email thật đến địa chỉ thử nghiệm, kiểm tra hiển thị tiếng Việt, kiểm tra thư mục Spam và nhấn Publish Zap.",
              "Trạng thái Zap chuyển sang ON (Published), sẵn sàng tự động lắng nghe phản hồi mới từ Google Forms.",
            ],
          ],
        },
      },
      {
        heading: "2. Sản phẩm cuối cùng: Mẫu Email chào mừng tự động (Ánh xạ trường động)",
        callout: {
          title: "Tiêu đề: [CLB Công Nghệ Sinh Viên] Chào mừng {{Họ và tên}} đến với ngôi nhà chung!",
          lines: [
            "Chào {{Họ và tên}},",
            "Ban Chủ nhiệm đã nhận được đơn đăng ký gia nhập {{Ban chuyên môn quan tâm}} của bạn! Cảm ơn bạn đã tin tưởng và lựa chọn đồng hành cùng câu lạc bộ trong học kỳ này.",
            "Dưới đây là các bước tiếp theo dành cho thành viên mới:",
            "1. Tham gia nhóm trao đổi chính thức của CLB tại: [Đường dẫn nhóm Discord / Zalo]",
            "2. Xem lịch sinh hoạt chào tân thành viên vào 19h00 Thứ Sáu tuần này tại [Phòng học / Link họp trực tuyến].",
            "Nếu có bất kỳ câu hỏi nào, bạn chỉ cần phản hồi trực tiếp email này nhé. Hẹn gặp bạn tại buổi gặp mặt đầu tiên!",
            "Thân mến, Ban Chủ nhiệm Câu lạc bộ",
          ],
        },
      },
      {
        heading: "3. Đánh giá lợi ích và 2 ý tưởng tự động hóa mở rộng cho CLB",
        list: [
          {
            label: "Phản hồi tức thời 24/7:",
            text: "Thành viên mới nhận được xác nhận chỉ sau vài phút điền đơn, tạo trải nghiệm chuyên nghiệp và tăng tỷ lệ tham gia buổi gặp mặt đầu tiên.",
          },
          {
            label: "Giải phóng thời gian vận hành:",
            text: "Loại bỏ hoàn toàn thao tác sao chép địa chỉ email và gửi thư lặp đi lặp lại cho Ban Chủ nhiệm, đặc biệt hiệu quả trong đợt tuyển quân đầu năm học.",
          },
          {
            label: "Giảm thiểu sai sót thủ công:",
            text: "Dữ liệu được ánh xạ trực tiếp từ biểu mẫu giúp tránh gõ sai tên, nhầm địa chỉ email hoặc bỏ sót đơn đăng ký.",
          },
        ],
        table: {
          headers: [
            "Ý tưởng mở rộng",
            "Luồng kết nối (Trigger -> Action)",
            "Giá trị thực tiễn mang lại",
          ],
          rows: [
            [
              "1. Thông báo tức thời & phân loại đơn tuyển quân về kênh điều hành",
              "Trigger: Google Forms (New Form Response) -> Action: Discord hoặc Slack (Send Channel Message) gửi thẻ thông tin ứng viên mới vào kênh #tuyen-thanh-vien.",
              "Ban Chủ nhiệm và trưởng các ban nắm bắt số lượng, chất lượng đơn đăng ký theo thời gian thực mà không cần mở file Google Sheets kiểm tra thủ công nhiều lần trong ngày.",
            ],
            [
              "2. Tự động gửi lịch nhắc và tài liệu trước buổi sinh hoạt / workshop",
              "Trigger: Google Calendar (Event Start – kích hoạt trước sự kiện 24 giờ) -> Action: Gmail (Send Email) hoặc Discord (Send Channel Message) tự động gửi thông báo địa điểm, nội dung chính và đường dẫn tài liệu chuẩn bị.",
              "Duy trì nếp sinh hoạt đều đặn, hạn chế tình trạng thành viên quên lịch họp và giảm áp lực ghi nhớ cho ban thư ký CLB.",
            ],
          ],
        },
      },
    ],
  },
];
