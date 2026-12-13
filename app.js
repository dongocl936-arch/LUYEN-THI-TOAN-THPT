


const topics = [{"id": 0, "grade": "10", "group": "Đại số", "title": "Mệnh đề và tập hợp", "theory": "Phủ định của “mọi phần tử đều có tính chất P” là “tồn tại ít nhất một phần tử không có tính chất P”. Giao A ∩ B gồm các phần tử thuộc cả hai tập hợp.", "example": "Nếu A = {1, 2, 3} và B = {2, 3, 4} thì A ∩ B = {2, 3}.", "questions": [{"prompt": "Phủ định của “mọi số thực x đều thỏa x² ≥ 1” là gì?", "options": ["Có số thực x sao cho x² < 1", "Mọi x đều có x² < 1", "Có x sao cho x² ≥ 1", "Mọi x đều có x² = 1"], "correct": 0, "explanation": "Phủ định lượng từ “mọi” thành “tồn tại” và phủ định bất đẳng thức."}, {"prompt": "Với A = {1, 3}, B = {2, 3}, A ∪ B là gì?", "options": ["∅", "{1, 2, 3}", "{3}", "{1, 2}"], "correct": 1, "explanation": "Hợp gồm các phần tử thuộc ít nhất một trong hai tập hợp."}]}, {"id": 1, "grade": "10", "group": "Đại số", "title": "Bất phương trình bậc nhất hai ẩn", "theory": "Đường thẳng ax + by = c chia mặt phẳng thành hai nửa. Thử một điểm ngoài đường thẳng để chọn miền nghiệm. Dấu ≤ hoặc ≥ lấy cả đường biên.", "example": "Với x + y ≤ 2, điểm O(0, 0) thỏa 0 ≤ 2 nên lấy nửa mặt phẳng chứa O và đường biên.", "questions": [{"prompt": "Điểm nào thỏa 2x + y > 3?", "options": ["(1, 1)", "(0, 0)", "(0, 3)", "(2, 0)"], "correct": 3, "explanation": "Tại (2, 0), vế trái bằng 4 > 3."}, {"prompt": "Trong miền x ≥ 0, y ≥ 0, x + y ≤ 4, giá trị lớn nhất của 2x + y là bao nhiêu?", "options": ["8", "4", "6", "12"], "correct": 0, "explanation": "Ta có 2x + y ≤ 2(x + y) ≤ 8. Điểm (4, 0) đạt 8."}]}, {"id": 2, "grade": "10", "group": "Đại số", "title": "Hàm số bậc hai", "theory": "Parabol y = ax² + bx + c có trục đối xứng x = −b/(2a). Nếu a > 0, đỉnh cho giá trị nhỏ nhất. Nếu a < 0, đỉnh cho giá trị lớn nhất.", "example": "Viết x² − 4x + 1 = (x − 2)² − 3, suy ra đỉnh I(2, −3).", "questions": [{"prompt": "Trục đối xứng của y = x² − 6x + 5 là đường nào?", "options": ["x = 6", "y = 3", "x = 3", "x = −3"], "correct": 2, "explanation": "Thay a = 1 và b = −6 vào x = −b/(2a)."}, {"prompt": "Giá trị lớn nhất của y = −x² + 4x + 1 là bao nhiêu?", "options": ["4", "1", "2", "5"], "correct": 3, "explanation": "Viết y = −(x − 2)² + 5 và cho x = 2."}]}, {"id": 3, "grade": "10", "group": "Hình học", "title": "Hệ thức lượng trong tam giác", "theory": "Với a, b, c lần lượt đối diện các góc A, B, C, ta có a² = b² + c² − 2bc cos A và diện tích S = ½bc sin A.", "example": "Nếu b = 3, c = 4 và A = 90° thì a² = 9 + 16 = 25, suy ra a = 5.", "questions": [{"prompt": "Tam giác có b = 6, c = 8 và A = 30°. Diện tích bằng bao nhiêu?", "options": ["6", "12", "24", "48"], "correct": 1, "explanation": "S = ½ × 6 × 8 × sin 30° = 12."}, {"prompt": "Nếu b = c = 4 và A = 60° thì cạnh a bằng bao nhiêu?", "options": ["2", "4√2", "4", "8"], "correct": 2, "explanation": "Định lý côsin cho a² = 16 + 16 − 32 × ½ = 16."}]}, {"id": 4, "grade": "10", "group": "Hình học", "title": "Vectơ và tọa độ trong mặt phẳng", "theory": "Với A(x₁, y₁), B(x₂, y₂), tọa độ vectơ AB là (x₂ − x₁, y₂ − y₁). Tích vô hướng của (a, b) và (c, d) bằng ac + bd.", "example": "Cho A(1, 2), B(4, 6). Vectơ AB = (3, 4) nên AB = √(9 + 16) = 5.", "questions": [{"prompt": "Cho A(2, −1), B(5, 3). Tọa độ vectơ AB là gì?", "options": ["(3, 4)", "(7, 2)", "(−3, −4)", "(3, 2)"], "correct": 0, "explanation": "Lấy tọa độ điểm cuối trừ tọa độ điểm đầu."}, {"prompt": "Đường tròn tâm (1, −2), bán kính 3 có phương trình nào?", "options": ["x² + y² = 9", "(x − 1)² + (y + 2)² = 9", "(x + 1)² + (y − 2)² = 9", "(x − 1)² + (y + 2)² = 3"], "correct": 1, "explanation": "Thay tâm và bình phương bán kính vào phương trình đường tròn."}]}, {"id": 5, "grade": "10", "group": "Hình học", "title": "Ba đường conic", "theory": "Elip, hypebol và parabol là ba đường conic. Với elip có phương trình x²/a² + y²/b² = 1 và a > b > 0, độ dài trục lớn là 2a, trục nhỏ là 2b.", "example": "Elip x²/25 + y²/9 = 1 có a = 5, b = 3 và tiêu điểm (±4, 0) vì c² = 25 − 9.", "questions": [{"prompt": "Trục lớn của elip x²/16 + y²/4 = 1 dài bao nhiêu?", "options": ["4", "16", "2", "8"], "correct": 3, "explanation": "Ta có a = 4 nên độ dài trục lớn 2a = 8."}, {"prompt": "Phương trình nào biểu diễn hypebol?", "options": ["x²/9 − y²/4 = 1", "x²/9 + y²/4 = 1", "x² + y² = 9", "y² = 4x"], "correct": 0, "explanation": "Dạng chính tắc của hypebol có hai số hạng bình phương trái dấu."}]}, {"id": 6, "grade": "10", "group": "Thống kê và xác suất", "title": "Tổ hợp và xác suất cổ điển", "theory": "Chọn k phần tử từ n phần tử, không xét thứ tự, có C(n, k) cách. Khi các kết quả đồng khả năng, xác suất bằng số kết quả thuận lợi chia số kết quả có thể.", "example": "Chọn 2 bạn từ 5 bạn có C(5, 2) = 5 × 4 / 2 = 10 cách.", "questions": [{"prompt": "Chọn 3 học sinh từ 5 học sinh có bao nhiêu cách?", "options": ["15", "8", "10", "60"], "correct": 2, "explanation": "Thứ tự không quan trọng. C(5, 3) = 10."}, {"prompt": "Gieo một xúc xắc cân đối. Xác suất ra số lớn hơn 4 là bao nhiêu?", "options": ["1/6", "1/2", "2/3", "1/3"], "correct": 3, "explanation": "Hai kết quả thuận lợi là 5 và 6 trong sáu mặt."}]}, {"id": 7, "grade": "10", "group": "Thống kê và xác suất", "title": "Số gần đúng và mẫu số liệu", "theory": "Trung vị là giá trị ở giữa sau khi sắp xếp. Nếu số quan sát chẵn, lấy trung bình cộng hai giá trị giữa. Sai số tuyệt đối là độ lớn của hiệu giữa giá trị đúng và giá trị gần đúng.", "example": "Mẫu 2, 4, 7, 9 có trung vị (4 + 7)/2 = 5,5.", "questions": [{"prompt": "Trung vị của mẫu 8, 2, 9, 5, 1 là bao nhiêu?", "options": ["4", "5", "8", "9"], "correct": 1, "explanation": "Sắp xếp được 1, 2, 5, 8, 9. Số ở giữa là 5."}, {"prompt": "Lấy 3,14 làm giá trị gần đúng của 3,142. Sai số tuyệt đối là bao nhiêu?", "options": ["0,2", "0,012", "0,002", "0,02"], "correct": 2, "explanation": "Lấy trị tuyệt đối của 3,142 − 3,14."}]}, {"id": 8, "grade": "11", "group": "Đại số", "title": "Hàm số và phương trình lượng giác", "theory": "Hàm sin và cos có chu kỳ 2π. Nếu sin x = sin α thì x = α + 2kπ hoặc x = π − α + 2kπ, với k nguyên.", "example": "Trong [0, 2π), sin x = 1/2 tại π/6 và 5π/6.", "questions": [{"prompt": "Chu kỳ dương nhỏ nhất của y = cos x là bao nhiêu?", "options": ["2π", "π", "π/2", "4π"], "correct": 0, "explanation": "cos(x + 2π) = cos x với mọi x và 2π là chu kỳ dương nhỏ nhất."}, {"prompt": "Trong [0, 2π), cos x = 0 có bao nhiêu nghiệm?", "options": ["3", "2", "1", "0"], "correct": 1, "explanation": "Hai nghiệm là π/2 và 3π/2."}]}, {"id": 9, "grade": "11", "group": "Đại số", "title": "Dãy số, cấp số cộng và cấp số nhân", "theory": "Cấp số cộng có uₙ = u₁ + (n − 1)d. Cấp số nhân có uₙ = u₁qⁿ⁻¹. Chỉ số n bắt đầu từ 1 trong hai công thức.", "example": "Cấp số cộng 3, 7, 11, … có d = 4 nên u₅ = 19.", "questions": [{"prompt": "Cấp số cộng có u₁ = 2, d = 3. Tính u₆.", "options": ["20", "15", "18", "17"], "correct": 3, "explanation": "u₆ = 2 + 5 × 3 = 17."}, {"prompt": "Cấp số nhân có u₁ = 2, q = 3. Tính u₄.", "options": ["54", "18", "81", "24"], "correct": 0, "explanation": "u₄ = 2 × 3³ = 54."}]}, {"id": 10, "grade": "11", "group": "Đại số", "title": "Giới hạn và tính liên tục", "theory": "Tại x₀, hàm liên tục khi giới hạn tại x₀ bằng f(x₀). Đa thức liên tục trên ℝ. Với phân thức dạng 0/0, có thể rút gọn trước khi lấy giới hạn.", "example": "Khi x ≠ 2, (x² − 4)/(x − 2) = x + 2 nên giới hạn khi x → 2 bằng 4.", "questions": [{"prompt": "Giới hạn của 3/n khi n → ∞ là bao nhiêu?", "options": ["1", "Không tồn tại", "0", "3"], "correct": 2, "explanation": "Mẫu tăng không giới hạn còn tử cố định."}, {"prompt": "Cho f(x) = (x² − 1)/(x − 1) khi x ≠ 1 và f(1) = a. Giá trị nào của a làm f liên tục tại 1?", "options": ["0", "1", "−2", "2"], "correct": 3, "explanation": "Rút gọn thành x + 1 khi x ≠ 1, nên giới hạn tại 1 là 2."}]}, {"id": 11, "grade": "11", "group": "Đại số", "title": "Hàm số mũ và lôgarit", "theory": "Với a > 0, a ≠ 1 và b > 0, logₐ b = c tương đương aᶜ = b. Khi a > 1, hàm mũ cơ số a đồng biến.", "example": "log₂ 8 = 3 vì 2³ = 8.", "questions": [{"prompt": "Nghiệm của 3ˣ = 81 là bao nhiêu?", "options": ["9", "4", "3", "27"], "correct": 1, "explanation": "Viết 81 = 3⁴ rồi so sánh số mũ."}, {"prompt": "Điều kiện xác định của log₂(x − 3) là gì?", "options": ["x > 0", "x < 3", "x > 3", "x ≥ 3"], "correct": 2, "explanation": "Biểu thức trong lôgarit phải dương."}]}, {"id": 12, "grade": "11", "group": "Đại số", "title": "Đạo hàm", "theory": "Đạo hàm f′(a) là hệ số góc của tiếp tuyến tại điểm có hoành độ a. Tiếp tuyến có phương trình y = f(a) + f′(a)(x − a).", "example": "Với f(x) = x², ta có f′(x) = 2x. Tại x = 2, tiếp tuyến là y = 4 + 4(x − 2) = 4x − 4.", "questions": [{"prompt": "Đạo hàm của y = x³ − 2x là gì?", "options": ["3x² − 2", "x² − 2", "3x²", "3x − 2"], "correct": 0, "explanation": "Lấy đạo hàm từng hạng tử."}, {"prompt": "Hệ số góc tiếp tuyến của y = x² + 1 tại x = 3 bằng bao nhiêu?", "options": ["9", "6", "10", "3"], "correct": 1, "explanation": "Tính y′ = 2x, rồi thay x = 3."}]}, {"id": 13, "grade": "11", "group": "Hình học", "title": "Song song trong không gian", "theory": "Hai đường thẳng song song phải đồng phẳng và không cắt nhau. Nếu một đường thẳng nằm ngoài mặt phẳng và song song với một đường thuộc mặt phẳng thì nó song song với mặt phẳng đó.", "example": "Trong hình hộp ABCD.A′B′C′D′, AB song song với A′B′, nên AB song song với mặt phẳng (A′B′C′D′).", "questions": [{"prompt": "Hai đường thẳng chéo nhau có đồng phẳng không?", "options": ["Luôn có", "Chỉ khi chúng bằng nhau", "Chỉ khi chúng vuông góc", "Không"], "correct": 3, "explanation": "Hai đường chéo nhau không cùng nằm trong một mặt phẳng."}, {"prompt": "Trong hình lập phương ABCD.A′B′C′D′, cạnh nào song song với AB?", "options": ["C′D′", "BC", "AA′", "AD"], "correct": 0, "explanation": "C′D′ cùng phương với CD, mà CD song song với AB."}]}, {"id": 14, "grade": "11", "group": "Hình học", "title": "Vuông góc và khoảng cách", "theory": "Nếu một đường thẳng vuông góc với hai đường cắt nhau trong một mặt phẳng, nó vuông góc với mặt phẳng đó. Khoảng cách từ điểm đến mặt phẳng là độ dài đoạn vuông góc.", "example": "Trong hình lập phương cạnh 4, AA′ vuông góc với đáy nên khoảng cách từ A′ đến mặt đáy là 4.", "questions": [{"prompt": "Trong hình lập phương, AA′ vuông góc với mặt phẳng nào?", "options": ["(ADD′A′)", "(AA′C′C)", "(ABCD)", "(ABB′A′)"], "correct": 2, "explanation": "AA′ vuông góc với hai đường AB, AD cắt nhau trong mặt đáy."}, {"prompt": "Hình chóp có SA vuông góc với đáy và SA = 5 cm. Khoảng cách từ S đến đáy là bao nhiêu?", "options": ["10 cm", "2,5 cm", "0 cm", "5 cm"], "correct": 3, "explanation": "A là hình chiếu vuông góc của S trên đáy."}]}, {"id": 15, "grade": "11", "group": "Thống kê và xác suất", "title": "Mẫu ghép nhóm và biến cố độc lập", "theory": "Trung bình mẫu ghép nhóm được ước tính bằng trung bình có trọng số của các trung điểm lớp. Nếu A và B độc lập, P(A ∩ B) = P(A)P(B).", "example": "Hai phép gieo đồng xu cân đối độc lập. Xác suất cả hai ra ngửa bằng ½ × ½ = ¼.", "questions": [{"prompt": "Hai nhóm [0, 10) và [10, 20) có cùng tần số. Trung bình ghép nhóm là bao nhiêu?", "options": ["20", "10", "5", "15"], "correct": 1, "explanation": "Trung điểm là 5 và 15. Hai tần số bằng nhau nên lấy (5 + 15)/2."}, {"prompt": "A, B độc lập với P(A) = 0,4 và P(B) = 0,5. Tính P(A ∩ B).", "options": ["0,1", "0,45", "0,2", "0,9"], "correct": 2, "explanation": "Nhân 0,4 với 0,5."}]}, {"id": 16, "grade": "12", "group": "Đại số", "title": "Ứng dụng đạo hàm", "theory": "Trên một khoảng, nếu f′ luôn dương thì f đồng biến, nếu f′ luôn âm thì f nghịch biến. Để tìm giá trị lớn nhất trên đoạn, so sánh giá trị tại hai đầu đoạn và các điểm tới hạn bên trong.", "example": "f(x) = x² − 4x trên [0, 3]. So sánh f(0) = 0, f(2) = −4, f(3) = −3. Giá trị lớn nhất bằng 0.", "questions": [{"prompt": "Hàm f(x) = x² − 6x đạt cực tiểu tại hoành độ nào?", "options": ["3", "−3", "0", "6"], "correct": 0, "explanation": "f′(x) = 2x − 6 đổi dấu từ âm sang dương khi qua x = 3."}, {"prompt": "Giá trị lớn nhất của f(x) = −x² + 2x trên [0, 3] là bao nhiêu?", "options": ["2", "1", "0", "−3"], "correct": 1, "explanation": "So sánh f(0) = 0, f(1) = 1 và f(3) = −3."}]}, {"id": 17, "grade": "12", "group": "Đại số", "title": "Nguyên hàm và tích phân", "theory": "Nếu F′ = f thì F + C là họ nguyên hàm của f trên một khoảng. Tích phân từ a đến b của f bằng F(b) − F(a) khi f liên tục trên đoạn.", "example": "Tích phân của 2x từ 0 đến 3 bằng 3² − 0² = 9.", "questions": [{"prompt": "Họ nguyên hàm của f(x) = 6x² là gì?", "options": ["6x³ + C", "12x + C", "3x² + C", "2x³ + C"], "correct": 3, "explanation": "Lấy đạo hàm của 2x³ + C được 6x²."}, {"prompt": "Diện tích miền dưới y = x trên đoạn [0, 4], phía trên trục Ox, bằng bao nhiêu?", "options": ["8", "16", "4", "2"], "correct": 0, "explanation": "Tích phân của x từ 0 đến 4 bằng 4²/2 = 8."}]}, {"id": 18, "grade": "12", "group": "Hình học", "title": "Vectơ trong không gian Oxyz", "theory": "Trong Oxyz, vectơ AB có ba thành phần là hiệu tọa độ tương ứng của B và A. Độ dài vectơ (a, b, c) bằng √(a² + b² + c²).", "example": "A(1, 0, 2), B(3, 1, 4) cho vectơ AB = (2, 1, 2) và AB = 3.", "questions": [{"prompt": "Độ dài vectơ (1, 2, 2) là bao nhiêu?", "options": ["9", "√5", "3", "5"], "correct": 2, "explanation": "Bình phương độ dài là 1 + 4 + 4 = 9."}, {"prompt": "Tích vô hướng của (1, 2, 3) và (2, 0, −1) bằng bao nhiêu?", "options": ["1", "5", "−3", "−1"], "correct": 3, "explanation": "Tính 1 × 2 + 2 × 0 + 3 × (−1) = −1."}]}, {"id": 19, "grade": "12", "group": "Hình học", "title": "Mặt phẳng, đường thẳng và mặt cầu", "theory": "Mặt phẳng ax + by + cz + d = 0 có vectơ pháp tuyến (a, b, c). Mặt cầu tâm I(a, b, c), bán kính R có phương trình (x − a)² + (y − b)² + (z − c)² = R².", "example": "Mặt phẳng 2x − y + 3z = 0 có một vectơ pháp tuyến là (2, −1, 3).", "questions": [{"prompt": "Một vectơ pháp tuyến của mặt phẳng x + 2y − z + 4 = 0 là gì?", "options": ["(1, 0, 0)", "(1, 2, −1)", "(1, 2, 4)", "(2, −1, 4)"], "correct": 1, "explanation": "Đọc ba hệ số của x, y, z."}, {"prompt": "Đường thẳng x = 1 + 2t, y = 3 − t, z = 2 có vectơ chỉ phương nào?", "options": ["(2, 1, 0)", "(1, −1, 2)", "(2, −1, 0)", "(1, 3, 2)"], "correct": 2, "explanation": "Đọc ba hệ số của tham số t."}]}, {"id": 20, "grade": "12", "group": "Thống kê và xác suất", "title": "Độ phân tán của mẫu ghép nhóm", "theory": "Khoảng tứ phân vị bằng Q₃ − Q₁. Độ lệch chuẩn bằng căn bậc hai của phương sai. Với mẫu ghép nhóm, phương sai được tính bằng các giá trị đại diện và tần số tương ứng.", "example": "Nếu phương sai là 9 cm² thì độ lệch chuẩn là 3 cm.", "questions": [{"prompt": "Nếu Q₁ = 12 và Q₃ = 20 thì khoảng tứ phân vị bằng bao nhiêu?", "options": ["8", "16", "32", "4"], "correct": 0, "explanation": "Lấy Q₃ − Q₁ = 20 − 12 = 8."}, {"prompt": "Hai nhóm [0, 2) và [2, 4) đều có tần số 5. Phương sai ghép nhóm bằng bao nhiêu?", "options": ["0", "1", "2", "4"], "correct": 1, "explanation": "Hai trung điểm là 1, 3, trung bình là 2. Hai bình phương độ lệch đều bằng 1."}]}, {"id": 21, "grade": "12", "group": "Thống kê và xác suất", "title": "Xác suất có điều kiện và Bayes", "theory": "Khi P(B) > 0, P(A ∣ B) = P(A ∩ B)/P(B). Công thức Bayes viết P(A ∣ B) = P(B ∣ A)P(A)/P(B) khi các xác suất có điều kiện đều xác định.", "example": "Trong 12 học sinh đi xe buýt có 3 bạn tham gia câu lạc bộ. Chọn ngẫu nhiên một bạn đi xe buýt, xác suất bạn ấy tham gia câu lạc bộ là 3/12 = 1/4.", "questions": [{"prompt": "Nếu P(A ∩ B) = 0,15, P(B) = 0,3 thì P(A ∣ B) bằng bao nhiêu?", "options": ["0,45", "0,15", "0,05", "0,5"], "correct": 3, "explanation": "Chia xác suất giao cho xác suất của biến cố điều kiện: 0,15/0,3 = 0,5."}, {"prompt": "Hai máy A, B làm lần lượt 60% và 40% sản phẩm. Tỉ lệ lỗi của từng máy là 1% và 3%. Xác suất chọn được sản phẩm lỗi là bao nhiêu?", "options": ["1,8%", "2%", "4%", "1,2%"], "correct": 0, "explanation": "Áp dụng xác suất toàn phần: 0,6 × 0,01 + 0,4 × 0,03 = 0,018."}]}];
const vi = n => n.toLocaleString('vi-VN',{maximumFractionDigits:6});
function mc(topic,prompt,values,explanation,seed) {
  const options=values.map(v=>typeof v==='number'?vi(v):v);
  const offset=seed%4;
  return {topic,type:'mc',prompt,options:options.slice(offset).concat(options.slice(0,offset)),correct:(4-offset)%4,explanation};
}
const tf = (topic,prompt,items) => ({topic,type:'tf',prompt,items});
const short = (topic,prompt,answer,explanation) => ({topic,type:'short',prompt,answer,explanation});

function exam(seed) {
  const a=seed+1, b=seed+3, c=seed+5;
  const m=(id,p,values,e)=>mc(id,p,values,e,seed+id);
  return [
    m(16,`Hàm số y = x² − ${2*a}x + 1 nghịch biến trên khoảng nào?`,[`(−∞, ${a})`,`(${a}, +∞)`,'(−∞, +∞)',`(${a-1}, ${a+1})`],`y′ = 2(x − ${a}), âm khi x < ${a}.`),
    m(16,`Tiệm cận ngang của đồ thị y = (${b}x + 1)/(x + 2) là đường nào?`,[`y = ${b}`,'x = −2',`y = ${b+1}`,'y = 1'],`Giới hạn khi x tiến ra vô cực bằng tỉ số hệ số bậc cao nhất, tức ${b}.`),
    m(17,`Họ nguyên hàm của f(x) = ${3*a}x² là gì?`,[`${a}x³ + C`,`${3*a}x³ + C`,`${a}x² + C`,`${6*a}x + C`],`Đạo hàm của ${a}x³ bằng ${3*a}x².`),
    m(17,`Tính tích phân của f(x) = 2x từ 1 đến ${b}.`,[b*b-1,b*b,b-1,2*b],`Nguyên hàm là x². Lấy ${b}² − 1² = ${b*b-1}.`),
    m(18,`Trong Oxyz, cho A(1, 0, 2), B(${a+1}, 2, 1). Tọa độ vectơ AB là gì?`,[`(${a}, 2, −1)`,`(${a}, 2, 1)`,`(${a+2}, 2, 3)`,`(−${a}, −2, 1)`],'Lấy tọa độ điểm B trừ tọa độ điểm A.'),
    m(19,`Mặt phẳng ${a}x − 2y + z = 3 có một vectơ pháp tuyến nào?`,[`(${a}, −2, 1)`,`(${a}, 2, 1)`,`(${a}, −2, 3)`,`(${a}, 1, −2)`],'Đọc hệ số của x, y, z theo thứ tự.'),
    m(19,`Mặt cầu (x − ${a})² + (y + 1)² + z² = ${b*b} có bán kính bao nhiêu?`,[b,b*b,a,b+1],`Bán kính là căn bậc hai của ${b*b}, bằng ${b}.`),
    m(20,`Mẫu ghép nhóm có Q₁ = ${a} và Q₃ = ${a+b}. Khoảng tứ phân vị bằng bao nhiêu?`,[b,a+b,2*a+b,b+1],`Lấy Q₃ − Q₁ = ${a+b} − ${a} = ${b}.`),
    m(21,`Trong 20 học sinh đi xe buýt có ${b} bạn tham gia CLB. Chọn ngẫu nhiên một học sinh đi xe buýt. Xác suất chọn được bạn tham gia CLB là bao nhiêu?`,[b/20,b/40,(b+1)/20,(20-b)/20],`Trong nhóm đã biết có 20 người, ${b} trường hợp thuận lợi.`),
    m(9,`Cấp số cộng có u₁ = ${a} và công sai 3. Tính u₅.`,[a+12,a+15,a+9,a+4],`u₅ = u₁ + 4d = ${a} + 12.`),
    m(11,`Giải phương trình 2ˣ = ${2**b}.`,[b,b+1,b-1,2**b],`Viết vế phải là 2 mũ ${b} rồi so sánh số mũ.`),
    m(2,`Parabol y = (x − ${a})² − 3 có đỉnh nào?`,[`(${a}, −3)`,`(−${a}, −3)`,`(${a}, 3)`,`(−${a}, 3)`],`Bình phương bằng 0 khi x = ${a}; khi đó y = −3.`),
    tf(16,`Cho hàm số f(x) = x³ − ${3*a*a}x.`,[
      [`f′(x) = 3x² − ${3*a*a}.`,true,'Lấy đạo hàm từng hạng tử.'],
      [`f đồng biến trên (−${a}, ${a}).`,false,`Trên khoảng đó x² < ${a*a} nên f′ âm.`],
      [`Hàm số đạt cực đại tại x = −${a}.`,true,'Đạo hàm đổi dấu từ dương sang âm.'],
      [`f(${a}) = ${2*a**3}.`,false,`Thay x = ${a} thu được f(x) = −${2*a**3}.`]
    ]),
    tf(17,`Một vật có vận tốc v(t) = ${a} + 2t (m/s) trên khoảng thời gian từ 0 đến 4 giây.`,[
      [`Vận tốc ban đầu là ${a+2} m/s.`,false,`v(0) = ${a} m/s.`],
      ['Gia tốc bằng 2 m/s².',true,'Gia tốc là đạo hàm của vận tốc.'],
      [`Trong 2 giây đầu vật đi được ${2*a+4} m.`,true,`Vận tốc dương nên quãng đường là tích phân của v, bằng 2 × ${a} + 4.`],
      [`Vận tốc trung bình từ t = 0 đến t = 4 bằng ${a+8} m/s.`,false,`Chia quãng đường ${4*a+16} cho 4, được ${a+4} m/s.`]
    ]),
    tf(19,`Trong Oxyz, cho I(${a}, 2, 0), A(${a}, 2, ${b}) và mặt cầu tâm I đi qua A.`,[
      [`Bán kính mặt cầu bằng ${b}.`,true,`IA là độ chênh lệch tọa độ z, bằng ${b}.`],
      [`Điểm (${a+b}, 2, 0) thuộc mặt cầu.`,true,'Khoảng cách từ điểm này đến I đúng bằng bán kính.'],
      [`Mặt phẳng z = ${b} đi qua tâm I.`,false,'Tâm có tọa độ z bằng 0.'],
      ['Mặt phẳng z = 0 tiếp xúc mặt cầu.',false,'Mặt phẳng qua tâm nên cắt mặt cầu theo đường tròn lớn.']
    ]),
    tf(21,`Hai dây chuyền A và B sản xuất lần lượt 60% và 40% sản phẩm. Tỉ lệ lỗi tương ứng là ${a}% và ${2*a}%.`,[
      ['Xác suất lấy được sản phẩm của dây chuyền B bằng 0,4.',true,'Dây chuyền B chiếm 40% sản lượng.'],
      [`Xác suất sản phẩm vừa thuộc B vừa bị lỗi bằng ${vi(2*a)}%.`,false,`Phải nhân thêm 0,4, được ${vi(0.8*a)}%.`],
      [`Xác suất lấy được sản phẩm lỗi bằng ${vi(1.4*a)}%.`,true,`Áp dụng xác suất toàn phần: 0,6 × ${a}% + 0,4 × ${2*a}%.`],
      ['Trong các sản phẩm lỗi, đa số đến từ A.',false,'Tỉ lệ đồng thời thuộc B và bị lỗi lớn hơn tỉ lệ đồng thời thuộc A và bị lỗi.']
    ]),
    short(16,`Có ${4*b} m hàng rào để quây ba cạnh của một mảnh đất hình chữ nhật dọc bờ kênh. Cạnh còn lại sát bờ kênh. Tìm diện tích lớn nhất (m²).`,2*b*b,`Gọi x là chiều rộng vuông góc bờ kênh. S = x(${4*b} − 2x) = ${2*b*b} − 2(x − ${b})². Giá trị lớn nhất đạt tại x = ${b}.`),
    short(17,`Tốc độ nước chảy vào bể là q(t) = ${a}t + 2 lít/phút. Tính số lít nước chảy vào trong 4 phút đầu.`,8*a+8,`Lấy tích phân của q từ 0 đến 4. Nguyên hàm là ${a}t²/2 + 2t, cho kết quả ${8*a+8}.`),
    short(19,`Thiết bị bay di chuyển theo x = 2t, y = ${a} + t, z = ${c} − t (tọa độ tính bằng mét). Tìm hoành độ tại thời điểm nó cắt mặt phẳng z = 2.`,2*(c-2),`Giải ${c} − t = 2 được t = ${c-2}. Thế vào x = 2t.`),
    short(20,`Mẫu ghép nhóm gồm [0, ${2*a}) và [${2*a}, ${4*a}), mỗi nhóm đều có tần số 8. Tính phương sai ghép nhóm.`,a*a,`Hai giá trị đại diện là ${a} và ${3*a}, trung bình ${2*a}. Hai bình phương độ lệch đều bằng ${a*a}.`),
    short(21,`Hai dây chuyền có cùng sản lượng. Tỉ lệ lỗi của dây chuyền thứ nhất là ${a}%, của dây chuyền thứ hai là ${3*a}%. Biết một sản phẩm bị lỗi, xác suất nó đến từ dây chuyền thứ hai bằng bao nhiêu phần trăm? Chỉ nhập số.`,75,`Bayes cho 0,5 × ${3*a}% / (0,5 × ${a}% + 0,5 × ${3*a}%) = 0,75, tức 75%.`),
    short(9,`Tháng đầu tiết kiệm ${a} trăm nghìn đồng. Mỗi tháng sau gửi nhiều hơn tháng trước 2 trăm nghìn đồng. Sau ${b} tháng, tổng số tiền bằng bao nhiêu trăm nghìn đồng? Bỏ qua lãi.`,b*(a+b-1),`Tổng cấp số cộng bằng ${b} × (${a} + ${a+2*(b-1)}) / 2.`)
  ];
}

const extra = [
  (n)=>[`Cho A = {1, 2, …, ${n+2}} và B = {${n}, ${n+1}, …, ${n+5}}. Số phần tử của A ∩ B là bao nhiêu?`,[3,2,4,5],`Giao gồm ${n}, ${n+1} và ${n+2}, có 3 phần tử.`],
  (n)=>[`Trong miền x ≥ 0, y ≥ 0, x + y ≤ ${n}, tìm giá trị lớn nhất của 3x + y.`,[3*n,n,2*n,4*n],`3x + y ≤ 3(x + y) ≤ ${3*n}. Điểm (${n}, 0) đạt dấu bằng.`],
  (n)=>[`Giá trị nhỏ nhất của y = x² − ${2*n}x là bao nhiêu?`,[-n*n,n*n,0,-2*n*n],`Viết y = (x − ${n})² − ${n*n}.`],
  (n)=>[`Tam giác có hai cạnh ${n} và 8, góc xen giữa 30°. Tính diện tích.`,[2*n,n,4*n,8*n],`S = ½ × ${n} × 8 × ½ = ${2*n}.`],
  (n)=>[`Tính tích vô hướng của u = (${n}, 2) và v = (2, 3).`,[2*n+6,2*n,3*n+6,2*n+3],`Nhân các tọa độ tương ứng rồi cộng, được 2 × ${n} + 6.`],
  (n)=>[`Elip có phương trình x²/${(n+2)**2} + y²/${n*n} = 1. Trục nhỏ dài bao nhiêu?`,[2*n,n,2*n+4,4*n],`Bán trục nhỏ b = ${n}, do đó 2b = ${2*n}.`],
  (n)=>[`Chọn 2 học sinh từ ${n+3} học sinh để cùng tham gia một hoạt động. Có bao nhiêu cách?`,[(n+3)*(n+2)/2,(n+3)*(n+2),n+3,(n+3)*(n+4)/2],`Không phân biệt thứ tự nên dùng C(${n+3}, 2).`],
  (n)=>[`Tìm khoảng biến thiên của mẫu ${n+6}, ${n}, ${n+3}, ${n+10}, ${n+2}.`,[10,6,8,3],`Lấy số lớn nhất trừ số nhỏ nhất: ${n+10} − ${n} = 10.`],
  (n)=>[`Trong [0, 2π), phương trình sin x = 1/${n} có bao nhiêu nghiệm?`,[2,1,0,4],`Vì 0 < 1/${n} < 1, có một nghiệm trong mỗi góc phần tư I và II.`],
  (n)=>[`Cấp số nhân có u₁ = ${n}, công bội 2. Tính tổng bốn số hạng đầu.`,[15*n,8*n,16*n,7*n],`Tổng bằng ${n} × (1 + 2 + 4 + 8).`],
  (n)=>[`Tính giới hạn của (\(x² − ${n*n}\))/(x − ${n}) khi x tiến đến ${n}.`,[2*n,n,0,2*n+1],`Rút gọn phân thức thành x + ${n} với x ≠ ${n}.`],
  (n)=>[`Hàm số y = log₂(x + ${n}) có tập xác định nào?`,[`(−${n}, +∞)`,`[−${n}, +∞)`,`(${n}, +∞)`,'ℝ'],`Điều kiện x + ${n} > 0.`],
  (n)=>[`Tính hệ số góc của tiếp tuyến với y = x² − 1 tại x = ${n}.`,[2*n,n,n-1,2*n-1],`Đạo hàm là 2x; thay x = ${n}.`],
  (n)=>[`Trong tam giác ABC thuộc đáy hình chóp S.ABC, D và E nằm trên SA và SB. Biết SD/SA = SE/SB = 1/${n}, AB dài ${5*n} cm. Tính DE (cm).`,[5,5*n,5*(n+1),5/n],`Tam giác SDE đồng dạng với SAB, nên DE = AB/${n} = 5 cm.`],
  (n)=>[`Hình hộp chữ nhật có chiều cao ${n} cm và hai cạnh đáy dài 3 cm, 4 cm. Tính khoảng cách từ một đỉnh ở mặt trên đến mặt đáy (cm).`,[n,n+1,5*n,2*n],`Cạnh bên vuông góc với mặt đáy nên độ dài cạnh bên bằng khoảng cách cần tìm.`],
  (n)=>[`Hai biến cố A, B độc lập có P(A) = 1/${n} và P(B) = 1/3. Tìm P(A ∩ B).`,[`1/${3*n}`,`1/${n+3}`,`1/${n}`,`2/${3*n}`],`Nhân 1/${n} với 1/3.`]
];
const app=document.getElementById('app');
const notice=document.getElementById('notice');
const key='toan-thpt-pro-v2';
const fresh=()=>({best:{},rates:{},practiceStats:{},history:[],wrong:{},saved:{},flashcards:{},draft:null});
let state=fresh();
try {
  const stored=JSON.parse(localStorage.getItem(key));
  if(stored && typeof stored==='object' && !Array.isArray(stored)) state={...state,...stored};
  for(const k of ['best','rates','practiceStats','wrong','saved','flashcards']) if(!state[k] || typeof state[k]!=='object' || Array.isArray(state[k])) state[k]={};
  if(!Array.isArray(state.history)) state.history=[];
  const old=JSON.parse(localStorage.getItem('toan-thpt-2018-progress-v1'));
  if(old && typeof old==='object'){
    for(const [id,score] of Object.entries(old)){
      const previous='original-'+id;
      if(Number.isInteger(score) && score>=0 && score<=2 && !(previous in state.best)) state.best[previous]=score;
    }
  }
} catch { notice.textContent='Trình duyệt không đọc được tiến độ đã lưu.'; }
if(!state.saved || typeof state.saved!=='object' || Array.isArray(state.saved)) state.saved={};
if(!state.flashcards || typeof state.flashcards!=='object' || Array.isArray(state.flashcards)) state.flashcards={};
function save(){
  try {localStorage.setItem(key,JSON.stringify(state));}
  catch {notice.textContent='Trình duyệt không lưu được tiến độ. Kết quả hiện chỉ giữ trong phiên này.';}
}
function authoredPapers(){
 const m=(id,p,opts,e)=>mc(id,p,opts.split('~'),e,(id+p.length)%4);
 const t=(id,p,items)=>tf(id,p,items.map(([s,v,e])=>[s,Boolean(v),e]));
 const n=short;
 return [[
 m(16,'Hàm f có f′(x) = (x + 1)(x − 2)². Hàm có bao nhiêu điểm cực trị?','1~0~2~3','Đạo hàm đổi dấu tại −1 và giữ nguyên dấu khi đi qua 2.'),
 m(16,'Đồ thị y = (x² + 1)/(x − 1) có tiệm cận xiên nào?','y = x + 1~y = x − 1~y = x~x = 1','Chia đa thức được y = x + 1 + 2/(x − 1).'),
 m(16,'Cho f(x) = x + 4/x trên [1, 4]. Giá trị nhỏ nhất là bao nhiêu?','4~5~3~6','f′(x) = 1 − 4/x², đổi dấu từ âm sang dương tại x = 2. f(2) = 4.'),
 m(17,'Biết F′(x) = 2x + 3 và F(1) = 5. Tìm F(0).','1~2~0~5','F(x) = x² + 3x + C. Vì 1 + 3 + C = 5 nên C = 1.'),
 m(17,'Diện tích giữa y = x và y = x² trên [0, 1] bằng bao nhiêu?','1/6~1/3~1/2~5/6','Trên đoạn này x ≥ x². Tích phân của x − x² từ 0 đến 1 bằng 1/2 − 1/3.'),
 m(18,'Góc giữa (1, 1, 0) và (1, −1, 0) bằng bao nhiêu?','90°~0°~45°~180°','Hai vectơ khác 0 có tích vô hướng bằng 0.'),
 m(19,'Khoảng cách từ O(0, 0, 0) đến mặt phẳng 2x + 2y + z − 6 = 0 là bao nhiêu?','2~3~6~1','Chia |−6| cho √(4 + 4 + 1) = 3.'),
 m(19,'Đường thẳng nào đi qua M(1, −2, 3) và có vectơ chỉ phương (0, 1, 2)?','x = 1, y = −2 + t, z = 3 + 2t~x = 1 + t, y = −2, z = 3 + 2t~x = 1, y = −2 + 2t, z = 3 + t~x = 0, y = −2 + t, z = 3 + 2t','Cộng t lần vectơ chỉ phương vào tọa độ điểm M.'),
 m(20,'Mẫu ghép nhóm có lớp đầu [10, 15), lớp cuối [25, 30), cả hai có tần số khác 0. Khoảng biến thiên ghép nhóm là bao nhiêu?','20~15~10~30','Lấy đầu mút phải lớp cuối trừ đầu mút trái lớp đầu.'),
 m(21,'Hai biến cố A, B có P(A) = 0,5, P(B) = 0,6 và P(A ∩ B) = 0,3. Nhận định nào đúng?','A và B độc lập~A và B xung khắc~A và B đối nhau~A và B có cùng xác suất','P(A ∩ B) bằng tích 0,5 × 0,6.'),
 m(11,'Nghiệm của log₂(x − 1) = 3 là bao nhiêu?','9~8~7~4','Điều kiện x > 1 và x − 1 = 2³ = 8.'),
 m(6,'Từ 6 người, chọn một trưởng nhóm và một thư ký khác nhau. Có bao nhiêu cách?','30~15~36~12','Có 6 cách chọn trưởng nhóm và 5 cách chọn thư ký.'),
 t(16,'Xét f(x) = x + 1/x với x > 0.',[
 ['f′(x) = 1 + 1/x².',0,'Đạo hàm của 1/x bằng −1/x².'],['f giảm trên (0, 1).',1,'f′ âm khi 0 < x < 1.'],['Giá trị nhỏ nhất bằng 2.',1,'f đổi từ giảm sang tăng tại x = 1 và f(1) = 2.'],['Đồ thị có tiệm cận ngang y = 1.',0,'Hàm tiến tới +∞ khi x → +∞; đường y = x là tiệm cận xiên.']]),
 t(17,'Xét miền nằm dưới y = 4 − x², trên trục Ox và trong đoạn 0 ≤ x ≤ 2.',[
 ['f(x) không âm trên đoạn đã cho.',1,'Vì x² ≤ 4.'],['Một nguyên hàm của f là 4x − x³.',0,'Đạo hàm biểu thức đó là 4 − 3x².'],['Diện tích miền bằng 16/3.',1,'Lấy [4x − x³/3] từ 0 đến 2.'],['Diện tích nửa miền ứng với 0 ≤ x ≤ 1 bằng 8/3.',0,'Tích phân từ 0 đến 1 bằng 11/3.']]),
 t(19,'Cho mặt phẳng P: x + y + z = 3 và đường thẳng d: x = t, y = t, z = t.',[
 ['d vuông góc với P.',1,'Vectơ chỉ phương (1, 1, 1) song song với pháp tuyến P.'],['Giao điểm của d và P là (3, 3, 3).',0,'Giải 3t = 3 được t = 1.'],['Gốc O nằm trên d.',1,'Lấy t = 0.'],['Khoảng cách từ O đến P bằng 3.',0,'Khoảng cách bằng 3/√3 = √3.']]),
 t(21,'Trong 100 học sinh có 45 em học CLB Toán, 30 em học CLB Tin và 12 em học cả hai. Chọn ngẫu nhiên một học sinh.',[
 ['Xác suất học ít nhất một CLB bằng 0,63.',1,'Cộng 45 và 30 rồi trừ 12 để tránh đếm hai lần.'],['Biết học CLB Tin, xác suất học CLB Toán là 0,4.',1,'Có 12 trong số 30 em học Tin.'],['Hai biến cố học Toán và học Tin độc lập.',0,'0,12 khác 0,45 × 0,30.'],['Xác suất chỉ học CLB Tin là 0,30.',0,'Chỉ học Tin có 30 − 12 = 18 em.']]),
 n(16,'Một cửa hàng bán 40 sản phẩm ở mức giá 120 nghìn đồng. Mỗi lần giảm 5 nghìn đồng thì bán thêm 5 sản phẩm. Với số lần giảm nguyên từ 0 đến 15, doanh thu tối đa là bao nhiêu nghìn đồng?',6400,'Gọi k là số lần giảm. R = (120 − 5k)(40 + 5k) = 6400 − 25(k − 8)². Chọn k = 8.'),
 n(17,'Tính thể tích vật thể tạo thành khi quay miền dưới y = 3√x, trên Ox, 0 ≤ x ≤ 2 quanh Ox. Nhập hệ số của π.',18,'V/π là tích phân của y² = 9x từ 0 đến 2, cho 18.'),
 n(19,'Mặt cầu tâm I(1, 2, 3) tiếp xúc với mặt phẳng z = 7. Tính bình phương bán kính.',16,'Bán kính là khoảng cách từ I đến mặt phẳng, bằng |3 − 7| = 4.'),
 n(20,'Mẫu ghép nhóm [0, 10), [10, 20), [20, 30) có tần số lần lượt 2, 3, 5. Tính giá trị trung bình ghép nhóm.',18,'Lấy (5 × 2 + 15 × 3 + 25 × 5)/10 = 18.'),
 n(21,'Có 4 thẻ đỏ và 6 thẻ xanh. Rút lần lượt hai thẻ, không hoàn lại. Biết thẻ đầu màu đỏ, xác suất thẻ thứ hai màu xanh bằng a/3. Tìm a.',2,'Còn 9 thẻ gồm 6 thẻ xanh, nên xác suất là 6/9 = 2/3.'),
 n(9,'Lương năm đầu là 100 triệu đồng. Mỗi năm tiếp theo tăng 10% so với năm trước. Tính lương năm thứ ba theo triệu đồng.',121,'Sau hai lần tăng, lương bằng 100 × 1,1² = 121.')
 ],[
 m(16,'Đồ thị y = (2x − 3)/(x + 4) cắt trục tung ở điểm nào?','(0, −3/4)~(0, 2)~(−4, 0)~(3/2, 0)','Trên trục tung x = 0, thay vào biểu thức được y = −3/4.'),
 m(16,'Cho hàm số y = −x³ + 3x. Điểm cực đại có hoành độ nào?','1~−1~0~3','y′ = 3(1 − x²) đổi dấu từ dương sang âm tại 1.'),
 m(17,'Biết tích phân của f trên [0, 4] bằng 9 và trên [0, 1] bằng 2. Tích phân trên [1, 4] bằng bao nhiêu?','7~11~18~4,5','Áp dụng tính chất cộng theo khoảng lấy tích phân: 9 − 2.'),
 m(17,'Họ nguyên hàm của cos(2x) là gì?','½ sin(2x) + C~2 sin(2x) + C~sin(2x) + C~−½ sin(2x) + C','Đạo hàm sin(2x) bằng 2cos(2x).'),
 m(18,'Trung điểm của đoạn nối A(−1, 4, 2) và B(5, 0, 6) là điểm nào?','(2, 2, 4)~(4, 4, 8)~(3, 2, 4)~(−2, 2, −2)','Mỗi tọa độ là trung bình cộng của hai tọa độ tương ứng.'),
 m(19,'Mặt phẳng qua A(1, 2, 3) và song song với Oxy có phương trình nào?','z = 3~x = 1~y = 2~x + y + z = 6','Mọi mặt phẳng song song với Oxy có z không đổi.'),
 m(19,'Điểm nào nằm ngoài mặt cầu x² + y² + z² = 9?','(2, 2, 2)~(1, 1, 1)~(0, 0, 3)~(2, 2, 0)','Tại (2, 2, 2), bình phương khoảng cách đến tâm là 12 > 9.'),
 m(20,'Khi cộng 5 vào mọi giá trị đại diện của mẫu ghép nhóm và giữ tần số, đại lượng nào giữ nguyên?','Độ lệch chuẩn~Số trung bình~Tứ phân vị thứ nhất~Tứ phân vị thứ ba','Mọi độ lệch so với trung bình giữ nguyên. Hai tứ phân vị dịch thêm 5 khi các khoảng nhóm cùng dịch.'),
 m(21,'P(A ∣ B) = 0,6 và P(B) = 0,5. Tính P(A ∩ B).','0,3~0,1~0,6~1,1','Dùng công thức nhân P(A ∩ B) = P(A ∣ B)P(B).'),
 m(15,'Hai biến cố độc lập có xác suất lần lượt 0,2 và 0,5. Xác suất xảy ra ít nhất một biến cố bằng bao nhiêu?','0,6~0,7~0,1~0,3','Tính 0,2 + 0,5 − 0,2 × 0,5 = 0,6.'),
 m(8,'Trong [0, 2π), nghiệm của sin x = −1 là gì?','3π/2~π/2~π~0','Trên đường tròn lượng giác, chỉ góc 3π/2 có tung độ −1.'),
 m(4,'Khoảng cách giữa A(−2, 1) và B(1, 5) bằng bao nhiêu?','5~7~25~1','AB = √(3² + 4²) = 5.'),
 t(16,'Mực nước trong bể được mô hình hóa bởi h(t) = −t² + 6t + 7 (cm), với 0 ≤ t ≤ 6 (giờ).',[
 ['Mực nước lúc đầu là 7 cm.',1,'Thay t = 0.'],['Mực nước cao nhất ở t = 6.',0,'Đỉnh parabol ứng với t = 3.'],['Tốc độ thay đổi ở t = 4 bằng −2 cm/giờ.',1,'h′(4) = 6 − 8.'],['Hai thời điểm t = 1 và t = 5 có mực nước khác nhau.',0,'Hai thời điểm cách đều trục đối xứng t = 3.']]),
 t(20,'Một mẫu ghép nhóm gồm [0, 4) và [4, 8) với tần số lần lượt 3 và 1.',[
 ['Hai giá trị đại diện là 2 và 6.',1,'Lấy trung điểm mỗi khoảng.'],['Trung bình ghép nhóm bằng 4.',0,'Trung bình có trọng số là (3 × 2 + 6)/4 = 3.'],['Phương sai ghép nhóm bằng 3.',1,'Lấy [3(2 − 3)² + (6 − 3)²]/4 = 3.'],['Khoảng biến thiên ghép nhóm bằng 4.',0,'Dùng hai đầu mút ngoài cùng, được 8 − 0 = 8.']]),
 t(19,'Cho mặt cầu tâm O bán kính 5 và đường thẳng d: x = t, y = 3, z = 0.',[
 ['Vectơ (1, 0, 0) là vectơ chỉ phương của d.',1,'Đọc các hệ số của t.'],['Điểm (0, 3, 0) thuộc mặt cầu.',0,'Khoảng cách đến O bằng 3.'],['d cắt mặt cầu tại hai điểm phân biệt.',1,'Thế vào phương trình được t² + 9 = 25 với hai nghiệm ±4.'],['Độ dài dây cung mà d cắt mặt cầu bằng 4.',0,'Hai giao điểm có hoành độ −4 và 4 nên dây cung dài 8.']]),
 t(21,'Hộp I có 3 bi trắng, 1 bi đen. Hộp II có 1 bi trắng, 3 bi đen. Chọn đều ngẫu nhiên một hộp rồi lấy ngẫu nhiên một viên.',[
 ['Xác suất lấy bi trắng nếu đã chọn hộp I là 3/4.',1,'Hộp I có 3 bi trắng trong 4 bi.'],['Xác suất lấy bi trắng bằng 1/2.',1,'Lấy trung bình 3/4 và 1/4 vì hai hộp đồng khả năng.'],['Biết đã lấy bi trắng, xác suất chọn hộp I bằng 1/2.',0,'Bayes cho (1/2 × 3/4)/(1/2) = 3/4.'],['Xác suất đồng thời chọn hộp II và lấy bi đen bằng 3/8.',1,'Nhân 1/2 với 3/4.']]),
 n(16,'Một hộp không nắp đáy vuông làm từ tấm bìa vuông cạnh 12 dm bằng cách cắt ở bốn góc các hình vuông cạnh x rồi gấp lại. Tìm thể tích lớn nhất (dm³).',128,'V = x(12 − 2x)² với 0 < x < 6. V′ = (12 − 2x)(12 − 6x), dương trước x = 2 và âm sau x = 2. V(2) = 128.'),
 n(17,'Tính diện tích giữa y = |x − 1| và trục Ox trên [0, 3].',2.5,'Hai phần là tam giác vuông có hai cạnh góc vuông lần lượt bằng 1 và 1, rồi 2 và 2. Tổng là 0,5 + 2.'),
 n(19,'Đường bay nối A(0, 0, 2) với B(10, 0, 7). Tính hoành độ giao điểm của đoạn AB với mặt phẳng z = 4.',4,'Viết (x, y, z) = (10t, 0, 2 + 5t). Đặt z = 4 được t = 2/5, vậy x = 4.'),
 n(20,'Mẫu ghép nhóm gồm [0, 10), [10, 20) với tần số lần lượt 1 và 3. Tính phương sai ghép nhóm.',18.75,'Trung bình là (5 + 3 × 15)/4 = 12,5. Phương sai là [(5 − 12,5)² + 3(15 − 12,5)²]/4 = 18,75.'),
 n(21,'Trong 200 sản phẩm, 80 thuộc nhóm X. Nhóm X có 12 sản phẩm lỗi, nhóm còn lại có 8 sản phẩm lỗi. Biết đã chọn một sản phẩm lỗi, tính xác suất nó thuộc X theo phần trăm.',60,'Trong 20 sản phẩm lỗi có 12 sản phẩm thuộc X. Tính 12/20 × 100 = 60.'),
 n(3,'Hai cạnh của một tam giác dài 7 và 10, góc giữa chúng bằng 60°. Tính bình phương độ dài cạnh đối diện góc 60°.',79,'Định lý côsin cho 7² + 10² − 2 × 7 × 10 × 1/2 = 79.')
 ]];
}
function paperSeven(){
  const m=(id,p,opts,e)=>mc(id,p,opts.split('~'),e,(p.length+id)%4);
  return [
    m(16,'Đồ thị y = (3x + 2)/(2x − 1) có tiệm cận đứng nào?','x = 1/2~x = −2/3~y = 3/2~x = −1/2','Mẫu bằng 0 tại x = 1/2 còn tử khác 0.'),
    m(16,'Hàm số y = x⁴ − 2x² có giá trị cực đại tại x = 0 bằng bao nhiêu?','0~−1~1~2','Đạo hàm 4x(x² − 1) đổi dấu từ dương sang âm tại 0; f(0) = 0.'),
    m(16,'Hàm số f thỏa f′(x) = −(x − 5)². Trên khoảng (5, +∞), f có tính đơn điệu nào?','Nghịch biến~Đồng biến~Không đổi~Vừa tăng vừa giảm','f′(x) < 0 với mọi x > 5.'),
    m(17,'Tìm họ nguyên hàm của 1/x trên (0, +∞).','ln x + C~1/x² + C~x ln x + C~−1/x² + C','Trên miền x > 0, đạo hàm của ln x là 1/x.'),
    m(17,'Tích phân của f(x) = 3 trên [−2, 4] bằng bao nhiêu?','18~6~12~2','Tích phân của hằng số bằng giá trị hằng số nhân với độ dài đoạn.'),
    m(18,'Tìm tọa độ tổng hai vectơ u = (2, −1, 4) và v = (−3, 2, 0).','(−1, 1, 4)~(5, −3, 4)~(−1, −1, 4)~(−6, −2, 0)','Cộng từng cặp tọa độ tương ứng.'),
    m(19,'Mặt phẳng nào song song với mặt phẳng 2x − y + z = 5?','4x − 2y + 2z = 7~4x − 2y + 2z = 10~2x + y + z = 5~x − 2y + z = 7','Hai vectơ pháp tuyến tỉ lệ. Sau khi chia phương trình thứ nhất cho 2, vế phải khác 5 nên hai mặt phẳng phân biệt.'),
    m(19,'Tâm của mặt cầu x² + y² + z² − 4x + 6y − 2z = 2 là điểm nào?','(2, −3, 1)~(−2, 3, −1)~(4, −6, 2)~(2, 3, 1)','Hoàn thành bình phương hoặc đọc các hệ số tuyến tính theo dạng −2ax − 2by − 2cz.'),
    m(20,'Độ lệch chuẩn của một mẫu bằng 2,5. Phương sai bằng bao nhiêu?','6,25~5~2,5~1,25','Bình phương độ lệch chuẩn 2,5² = 6,25.'),
    m(21,'Nếu P(B) = 0,4 và P(A ∩ B) = 0,04 thì P(A ∣ B) bằng bao nhiêu?','0,1~0,01~0,44~0,36','Chia 0,04 cho 0,4.'),
    m(10,'Tính giới hạn của (2n + 1)/(n + 3) khi n tiến đến vô cực.','2~0~1~3','Chia tử và mẫu cho n rồi lấy giới hạn.'),
    m(5,'Đường nào là parabol dạng chính tắc?','y² = 6x~x² + y² = 6~x²/9 − y²/6 = 1~x²/9 + y²/6 = 1','Dạng y² = 2px với p > 0 biểu diễn một parabol.'),
    tf(16,'Cho f(x) = x³ − 3x + 2 trên đoạn [−2, 3].',[
      ['f′(x) = 3x² − 3.',true,'Lấy đạo hàm từng hạng tử.'],
      ['f nghịch biến trên (1, 3).',false,'Đạo hàm dương khi x > 1.'],
      ['f(−1) = 4.',true,'Thay x = −1 để được −1 + 3 + 2.'],
      ['Giá trị lớn nhất trên đoạn bằng 4.',false,'So sánh các giá trị tại −2, −1, 1 và 3; lớn nhất là f(3) = 20.']
    ]),
    tf(17,'Xét hai đồ thị y = 2x và y = x².',[
      ['Hai đồ thị giao tại x = 0 và x = 2.',true,'Giải x² = 2x.'],
      ['Trên (0, 2), parabol nằm phía trên đường thẳng.',false,'2x − x² = x(2 − x) > 0.'],
      ['Diện tích miền kín giữa hai đồ thị bằng 4/3.',true,'Tích phân của 2x − x² từ 0 đến 2 bằng 4 − 8/3.'],
      ['Tích phân của x² − 2x trên [0, 2] bằng 4/3.',false,'Đảo thứ tự hai hàm thì tích phân đổi dấu.']
    ]),
    tf(19,'Trong Oxyz, đặt A(1, 0, 0), B(0, 2, 0), C(0, 0, 3). Xét mặt phẳng qua A, B và C.',[
      ['Mặt phẳng có phương trình x + y/2 + z/3 = 1.',true,'Thay tọa độ A, B, C, cả ba đều thỏa.'],
      ['Gốc O thuộc mặt phẳng.',false,'Vế trái tại O bằng 0.'],
      ['Vectơ (6, 3, 2) là một pháp tuyến.',true,'Nhân phương trình với 6 được 6x + 3y + 2z = 6.'],
      ['Khoảng cách từ O đến mặt phẳng bằng 1.',false,'Khoảng cách bằng 6/√(36 + 9 + 4) = 6/7.']
    ]),
    tf(21,'Một trường có 100 học sinh. Trong 40 em lớp 12 có 24 em tham gia CLB. Trong 60 em còn lại có 18 em tham gia CLB. Chọn ngẫu nhiên một học sinh.',[
      ['Xác suất học sinh được chọn tham gia CLB bằng 0,42.',true,'Có 24 + 18 = 42 em tham gia.'],
      ['Biết học sinh thuộc lớp 12, xác suất tham gia CLB là 0,24.',false,'Lấy 24/40 = 0,6.'],
      ['Biết học sinh tham gia CLB, xác suất thuộc lớp 12 bằng 4/7.',true,'Lấy 24/42 = 4/7.'],
      ['Việc thuộc lớp 12 và tham gia CLB là hai biến cố độc lập.',false,'0,6 khác xác suất tham gia chung 0,42.']
    ]),
    short(16,'Một thửa ruộng chữ nhật có chu vi 80 m. Tìm diện tích lớn nhất theo m².',400,'Gọi một cạnh là x thì cạnh kia bằng 40 − x. Diện tích bằng 400 − (x − 20)², lớn nhất khi x = 20.'),
    short(17,'Một vật chuyển động thẳng có vận tốc v(t) = 3t² − 12 (m/s). Tính quãng đường từ t = 0 đến t = 3 theo mét.',23,'v đổi dấu tại t = 2. Nguyên hàm là t³ − 12t. Quãng đường là |−16 − 0| + |−9 − (−16)| = 23.'),
    short(19,'Một mặt cầu tâm (2, −3, 4) tiếp xúc với mặt phẳng x = −1. Tìm bán kính.',3,'Bán kính bằng khoảng cách từ tâm đến mặt phẳng, tức |2 − (−1)|.'),
    short(20,'Mẫu ghép nhóm có tứ phân vị Q₁ = 24 và Q₃ = 42. Cận dưới của quy tắc 1,5 lần khoảng tứ phân vị bằng bao nhiêu?',-3,'Cận dưới là Q₁ − 1,5(Q₃ − Q₁) = 24 − 27 = −3.'),
    short(21,'Hai dây chuyền làm lần lượt 70% và 30% sản lượng. Tỉ lệ lỗi lần lượt là 2% và 5%. Tính tỉ lệ lỗi chung theo phần trăm, chỉ nhập số.',2.9,'Xác suất toàn phần bằng 0,70 × 0,02 + 0,30 × 0,05 = 0,029 tức 2,9%.'),
    short(6,'Một nhóm có 5 bạn nam và 4 bạn nữ. Có bao nhiêu cách chọn 3 bạn trong đó đúng 2 bạn nam?',40,'Chọn 2 trong 5 bạn nam và 1 trong 4 bạn nữ: C(5, 2) × 4 = 40.')
  ];
}

function paperEight(){
  const m=(id,p,o,e)=>mc(id,p,o.split('~'),e,(p.length+id)%4);
  return [
    m(16,'Đồ thị y = (x² − 2x + 3)/(x + 1) có tiệm cận xiên nào?','y = x − 3~y = x + 3~y = x − 2~x = −1','Chia đa thức, được y = x − 3 + 6/(x + 1).'),
    m(16,'Cho f′(x) = (x + 2)(x − 1). Hàm f nghịch biến trên khoảng nào?','(−2, 1)~(−∞, −2)~(1, +∞)~(−∞, +∞)','Hai thừa số trái dấu khi −2 < x < 1.'),
    m(16,'Giá trị nhỏ nhất của y = x³ − 3x trên [0, 2] là bao nhiêu?','−2~0~2~−3','So sánh f(0) = 0, f(1) = −2 và f(2) = 2.'),
    m(17,'Một nguyên hàm của f(x) = e^(3x) là gì?','e^(3x)/3~3e^(3x)~e^(3x)~e^x/3','Đạo hàm e^(3x) bằng 3e^(3x).'),
    m(17,'Tính tích phân của f(x) = x² từ −1 đến 2.','3~7/3~9~1','Thay hai cận vào nguyên hàm x³/3 rồi lấy hiệu: 8/3 − (−1/3) = 3.'),
    m(18,'Hai vectơ (2, −1, 3) và (1, 5, a) vuông góc. Tìm a.','1~−1~3~0','Tích vô hướng bằng 2 − 5 + 3a. Cho bằng 0 được a = 1.'),
    m(19,'Hai đường thẳng có vectơ chỉ phương lần lượt (1, 2, 2) và (−2, 1, 0). Góc giữa hai đường bằng bao nhiêu?','90°~0°~45°~60°','Tích vô hướng của hai vectơ bằng −2 + 2 = 0.'),
    m(19,'Mặt cầu (x + 1)² + (y − 2)² + z² = 25 cắt mặt phẳng z = 3 theo đường tròn bán kính bao nhiêu?','4~3~5~2','Khoảng cách từ tâm đến mặt phẳng là 3. Bán kính thiết diện bằng √(25 − 9) = 4.'),
    m(20,'Một mẫu ghép nhóm có phương sai 16. Nếu nhân tất cả giá trị đại diện với 2 và giữ tần số, phương sai mới bằng bao nhiêu?','64~32~16~8','Độ lệch so với trung bình tăng gấp 2, nên bình phương độ lệch tăng gấp 4.'),
    m(21,'Biết P(B) = 0,8 và P(A ∣ B) = 0,25. Tính P(A ∩ B).','0,2~0,32~0,55~0,25','Nhân P(B) và P(A ∣ B), được 0,8 × 0,25 = 0,2.'),
    m(9,'Một cấp số cộng có u₂ = 7 và u₅ = 16. Tìm công sai.','3~9~4~2','Hiệu u₅ − u₂ bằng 3 lần công sai.'),
    m(7,'Cho mẫu số liệu 2, 4, 4, 5, 10. Mốt của mẫu là bao nhiêu?','4~5~2~10','Giá trị 4 xuất hiện hai lần, thường xuyên nhất.'),
    tf(16,'Một bể có thể tích nước V(t) = t³ − 6t² + 9t + 20 (lít), với 0 ≤ t ≤ 4 (phút).',[
      ['Lúc đầu có 20 lít nước.',true,'V(0) = 20.'],
      ['Thể tích giảm trên khoảng (1, 3).',true,'V′(t) = 3(t − 1)(t − 3) < 0 trên khoảng đó.'],
      ['V′(2) = 3 lít/phút.',false,'V′(2) = 3(2 − 1)(2 − 3) = −3.'],
      ['Giá trị lớn nhất trên đoạn chỉ đạt tại t = 1.',false,'V(1) = V(4) = 24. Hai thời điểm cùng đạt giá trị lớn nhất.']
    ]),
    tf(17,'Một vật chuyển động thẳng có vận tốc v(t) = 4 − 2t (m/s), với 0 ≤ t ≤ 5.',[
      ['Gia tốc bằng 2 m/s².',false,'Đạo hàm của v bằng −2.'],
      ['Vật đổi chiều tại t = 2.',true,'Vận tốc đổi dấu tại đó.'],
      ['Độ dịch chuyển từ t = 0 đến t = 5 bằng −5 m.',true,'Nguyên hàm là 4t − t², cho hiệu 20 − 25 = −5.'],
      ['Quãng đường từ t = 0 đến t = 5 bằng 5 m.',false,'Quãng đường là tổng độ dài hai chặng: 4 + 9 = 13 m.']
    ]),
    tf(19,'Cho mặt phẳng P: x − 2y + 2z = 3 và đường thẳng d: x = 1 + t, y = t, z = 1.',[
      ['Đường thẳng d song song với P.',false,'Vectơ chỉ phương (1, 1, 0) có tích vô hướng với pháp tuyến bằng −1.'],
      ['Điểm (1, 0, 1) thuộc cả d và P.',true,'Lấy t = 0 và thế vào phương trình P.'],
      ['Khoảng cách từ O đến P bằng 1.',true,'Chia 3 cho √(1 + 4 + 4) = 3.'],
      ['Điểm (0, 0, 1) thuộc P.',false,'Vế trái bằng 2.']
    ]),
    tf(21,'Một cửa hàng có 40% đơn trực tuyến và 60% đơn tại quầy. Tỉ lệ đơn được giảm giá tương ứng là 25% và 10%. Chọn ngẫu nhiên một đơn.',[
      ['Xác suất đơn được giảm giá bằng 0,16.',true,'Tổng 0,4 × 0,25 + 0,6 × 0,10 = 0,16.'],
      ['Biết đơn được giảm giá, xác suất nó là đơn trực tuyến bằng 5/8.',true,'Chia 0,4 × 0,25 cho 0,16.'],
      ['Xác suất đơn vừa tại quầy vừa giảm giá là 0,10.',false,'Nhân 0,60 × 0,10 = 0,06.'],
      ['Loại đơn và việc giảm giá là hai biến cố độc lập.',false,'Tỉ lệ giảm giá của đơn trực tuyến là 0,25, khác tỉ lệ chung 0,16.']
    ]),
    short(16,'Một máng nước có tiết diện chữ nhật, uốn từ tấm tôn rộng 36 cm bằng cách gập thẳng đứng hai mép, mỗi mép rộng x cm. Tính diện tích tiết diện lớn nhất theo cm².',162,'S = x(36 − 2x) = 162 − 2(x − 9)² với 0 < x < 18. Diện tích lớn nhất bằng 162.'),
    short(17,'Tốc độ cấp nước vào bồn là q(t) = 6t − t² lít/phút trong 3 phút đầu. Tính lượng nước được cấp theo lít.',18,'Tích phân của q từ 0 đến 3 là [3t² − t³/3] từ 0 đến 3, bằng 27 − 9 = 18.'),
    short(19,'Tìm bình phương khoảng cách giữa điểm A(3, 2, 6) và mặt phẳng 2x + 2y + z = 4.',16,'Tử số của công thức khoảng cách bằng |6 + 4 + 6 − 4| = 12, mẫu bằng 3. Bình phương khoảng cách là 16.'),
    short(20,'Hai nhóm [10, 14) và [14, 18) có tần số bằng nhau. Tính độ lệch chuẩn ghép nhóm.',2,'Hai đại diện là 12 và 16, trung bình 14. Phương sai là 4, nên độ lệch chuẩn bằng 2.'),
    short(21,'Trong 50 học sinh, 30 em thích bóng đá và 18 trong số 30 em đó thích cầu lông. Biết đã chọn một em thích bóng đá, tính xác suất em đó cũng thích cầu lông theo phần trăm.',60,'Xét nhóm 30 em thích bóng đá. Có 18 trường hợp thuận lợi nên xác suất là 18/30 = 60%.'),
    short(11,'Một lượng vật chất ban đầu 64 g giảm một nửa sau mỗi 3 giờ. Sau bao nhiêu giờ lượng còn lại bằng 4 g?',12,'64 × (1/2)⁴ = 4 nên có bốn chu kỳ, mỗi chu kỳ 3 giờ.')
  ];
}

function paperNine(){
  const m=(id,p,o,e)=>mc(id,p,o.split('~'),e,(p.length+id)%4);
  return [
    m(16,'Đồ thị hàm số y = (5x + 1)/(2x − 4) có tiệm cận ngang nào?','y = 5/2~y = 2~x = 2~y = −1/4','Tỉ số hai hệ số của x là 5/2.'),
    m(16,'Cho f′(x) = x(x − 4). Hàm số đạt cực tiểu tại hoành độ nào?','4~0~2~−4','Đạo hàm đổi dấu từ âm sang dương tại 4.'),
    m(16,'Tìm giá trị lớn nhất của f(x) = 9 − (x − 4)² trên [0, 3].','8~9~0~−7','x trên đoạn gần 4 nhất khi x = 3, cho f(3) = 8.'),
    m(17,'Họ nguyên hàm của f(x) = 3x² − 4x + 5 là gì?','x³ − 2x² + 5x + C~x³ − 4x² + 5x + C~6x − 4 + C~3x³ − 2x² + 5 + C','Lấy nguyên hàm từng đơn thức.'),
    m(17,'Tính tích phân của sin x từ 0 đến π.','2~0~−2~1','Nguyên hàm −cos x cho kết quả 1 − (−1) = 2.'),
    m(18,'Độ dài của vectơ (2, −3, 6) là bao nhiêu?','7~11~49~5','Tính √(4 + 9 + 36) = 7.'),
    m(19,'Đường thẳng x = 3t, y = 1, z = 2t có vectơ chỉ phương nào?','(3, 0, 2)~(3, 1, 2)~(0, 1, 0)~(2, 0, 3)','Đọc ba hệ số của tham số t.'),
    m(19,'Góc giữa hai mặt phẳng x + y = 1 và x − y = 2 bằng bao nhiêu?','90°~0°~45°~60°','Hai pháp tuyến (1, 1, 0) và (1, −1, 0) vuông góc.'),
    m(20,'Hai nhóm [2, 6) và [6, 10) có tần số lần lượt 3 và 1. Tính giá trị trung bình ghép nhóm.','5~6~4~7','Giá trị đại diện là 4 và 8. Trung bình là (3 × 4 + 8)/4 = 5.'),
    m(21,'Cho P(A) = 0,6, P(B) = 0,5 và P(A ∩ B) = 0,2. Tìm P(B ∣ A).','1/3~2/5~1/5~3/5','Chia xác suất giao 0,2 cho P(A) = 0,6.'),
    m(8,'Hàm số y = sin(3x) có chu kỳ dương nhỏ nhất bằng bao nhiêu?','2π/3~π/3~2π~6π','Để 3x tăng đúng 2π thì x tăng 2π/3.'),
    m(6,'Gieo hai đồng xu cân đối độc lập. Xác suất có đúng một mặt ngửa là bao nhiêu?','1/2~1/4~3/4~1','Trong bốn kết quả đồng khả năng có hai kết quả đúng một mặt ngửa.'),
    tf(16,'Một vật di chuyển theo tọa độ s(t) = t³ − 6t² + 9t (m), với 0 ≤ t ≤ 4 (giây).',[
      ['Vận tốc là v(t) = 3t² − 12t + 9.',true,'Lấy đạo hàm của s theo t.'],
      ['Vật đứng yên tại t = 2.',false,'v(2) = −3 m/s.'],
      ['Vật chuyển động theo chiều âm trong khoảng (1, 3).',true,'v = 3(t − 1)(t − 3) âm trên khoảng này.'],
      ['Độ dịch chuyển từ t = 0 đến t = 4 bằng 12 m.',false,'s(4) − s(0) = 64 − 96 + 36 = 4 m.']
    ]),
    tf(17,'Xét miền dưới đồ thị y = 1 + x, phía trên trục Ox và trong dải 0 ≤ x ≤ 2.',[
      ['Miền có diện tích bằng 3.',false,'Tích phân của 1 + x từ 0 đến 2 bằng 4.'],
      ['Một nguyên hàm của 1 + x là x + x²/2.',true,'Đạo hàm của x + x²/2 đúng bằng 1 + x.'],
      ['Diện tích phần ứng với 0 ≤ x ≤ 1 bằng 1,5.',true,'Thay cận vào nguyên hàm được 1 + 1/2.'],
      ['Khi quay miền quanh Ox, bán kính tiết diện tại x = 2 bằng 2.',false,'Bán kính bằng tung độ 1 + 2 = 3.']
    ]),
    tf(19,'Xét mặt phẳng P: 2x − y + 2z = 6 và điểm A(1, 0, 2).',[
      ['A thuộc P.',true,'Thay A: 2 + 0 + 4 = 6.'],
      ['Vectơ n = (2, −1, 2) vuông góc với P.',true,'n là vectơ pháp tuyến.'],
      ['Mặt phẳng 4x − 2y + 4z = 12 song song và phân biệt với P.',false,'Hai phương trình tương đương nên hai mặt phẳng trùng nhau.'],
      ['Khoảng cách từ O đến P bằng 3.',false,'Khoảng cách là 6/√(4 + 1 + 4) = 2.']
    ]),
    tf(21,'Một thư viện có 200 lượt mượn sách, trong đó 80 lượt của học sinh lớp 12. Có 30 lượt mượn sách Toán, gồm 12 lượt của học sinh lớp 12. Chọn ngẫu nhiên một lượt.',[
      ['Xác suất lượt mượn là sách Toán bằng 0,30.',false,'Chia 30 cho 200 được 0,15.'],
      ['Biết lượt mượn là sách Toán, xác suất thuộc lớp 12 bằng 0,4.',true,'Trong 30 lượt sách Toán có 12 lượt của lớp 12.'],
      ['Biết lượt mượn thuộc lớp 12, xác suất là sách Toán bằng 0,4.',false,'Mẫu số là 80, nên xác suất bằng 12/80 = 0,15.'],
      ['Hai biến cố thuộc lớp 12 và mượn sách Toán độc lập.',true,'Tỉ lệ mượn sách Toán trong lớp 12 bằng tỉ lệ chung 0,15.']
    ]),
    short(16,'Xe đi quãng đường 120 km với tốc độ không đổi v, trong đó 40 ≤ v ≤ 80. Chi phí trên mỗi kilômét là v/2 + 1800/v nghìn đồng. Tìm tốc độ làm tổng chi phí nhỏ nhất, tính bằng km/h.',60,'Tổng chi phí bằng 120(v/2 + 1800/v). Đạo hàm biểu thức trong ngoặc là 1/2 − 1800/v², đổi dấu từ âm sang dương tại v = 60.'),
    short(17,'Trong 4 giờ, công suất điện p(t) = 2 + t/2 kW. Tính điện năng tiêu thụ theo kWh.',12,'Lấy tích phân từ 0 đến 4: [2t + t²/4] = 8 + 4.'),
    short(19,'Tìm khoảng cách từ I(2, 1, −1) đến mặt phẳng x + 2y + 2z = 8.',2,'Khoảng cách bằng |2 + 2 − 2 − 8|/√(1 + 4 + 4) = 6/3.'),
    short(20,'Mẫu ghép nhóm có quy mô 40 với các lớp [0, 10), [10, 20), [20, 30), tần số tương ứng 8, 20, 12. Tính trung vị ghép nhóm.',16,'Vị trí n/2 = 20 nằm ở lớp [10, 20). Nội suy: 10 + ((20 − 8)/20) × 10 = 16.'),
    short(21,'Một bưu cục nhận 60% đơn từ kênh A, 40% từ kênh B. Tỉ lệ giao muộn tương ứng là 4% và 9%. Biết một đơn giao muộn, xác suất đơn thuộc kênh B bằng bao nhiêu phần trăm?',60,'Xác suất muộn chung bằng 0,6 × 0,04 + 0,4 × 0,09 = 0,06. Tỉ lệ đơn của B trong nhóm muộn là 0,036/0,06 = 0,6.'),
    short(9,'Một lớp góp quỹ theo tuần. Tuần đầu góp 25 nghìn đồng, mỗi tuần sau góp thêm 5 nghìn đồng so với tuần trước. Tổng số tiền trong 6 tuần là bao nhiêu nghìn đồng?',225,'Tuần thứ sáu góp 50 nghìn đồng. Tổng là 6 × (25 + 50)/2 = 225.')
  ];
}

function paperTen(){
  const m=(id,p,o,e)=>mc(id,p,o.split('~'),e,(p.length+id)%4);
  return [
    m(16,'Cho f′(x) = (x − 1)²(x + 3). Tại hoành độ nào hàm số đạt cực tiểu?','−3~1~3~−1','Đạo hàm đổi dấu từ âm sang dương tại −3 và không đổi dấu tại 1.'),
    m(16,'Đồ thị y = (2x² + x − 1)/(x − 2) có tiệm cận xiên nào?','y = 2x + 5~y = 2x + 1~y = 2x − 3~y = x + 5','Phép chia cho thương 2x + 5 và dư 9.'),
    m(16,'Giá trị lớn nhất của y = x³ − 12x trên [0, 4] bằng bao nhiêu?','16~0~−16~64','Các giá trị tại 0, 2, 4 lần lượt là 0, −16, 16.'),
    m(17,'Một nguyên hàm của f(x) = 1/(x + 2) trên (−2, +∞) là gì?','ln(x + 2)~ln x + 2~(x + 2)²/2~−1/(x + 2)²','Đạo hàm của ln(x + 2) bằng 1/(x + 2).'),
    m(17,'Tích phân của cos x từ 0 đến π/2 bằng bao nhiêu?','1~0~−1~2','Nguyên hàm sin x cho hiệu sin(π/2) − sin 0 = 1.'),
    m(18,'Cho A(1, 2, −3), B(5, −2, 1). Tâm đối xứng của đoạn AB là điểm nào?','(3, 0, −1)~(2, −2, 2)~(6, 0, −2)~(3, 2, −1)','Tâm đối xứng của đoạn là trung điểm, lấy trung bình từng cặp tọa độ.'),
    m(19,'Mặt phẳng qua M(2, 1, 3) và có pháp tuyến (1, −2, 1) có phương trình nào?','x − 2y + z = 3~x − 2y + z = 0~x + 2y + z = 7~2x − y + z = 6','Dùng các hệ số 1, −2, 1 và thay M để tìm vế phải bằng 3.'),
    m(19,'Mặt cầu x² + y² + z² − 2x + 4y = 4 có bán kính bằng bao nhiêu?','3~2~√5~9','Viết lại thành (x − 1)² + (y + 2)² + z² = 9.'),
    m(20,'Hai mẫu ghép nhóm có độ lệch chuẩn 3 và 5. Phương sai của mẫu thứ hai lớn hơn mẫu thứ nhất bao nhiêu?','16~2~4~8','Bình phương hai độ lệch chuẩn rồi lấy hiệu: 25 − 9 = 16.'),
    m(21,'Cho P(A ∣ B) = 0,7 và P(B) = 0,2. Xác suất của A ∩ B bằng bao nhiêu?','0,14~0,35~0,5~0,9','Nhân xác suất có điều kiện 0,7 với xác suất điều kiện 0,2.'),
    m(11,'Tập nghiệm của bất phương trình 2ˣ ≥ 8 là gì?','[3, +∞)~(3, +∞)~(−∞, 3]~[8, +∞)','Hàm mũ cơ số 2 tăng và 8 = 2³.'),
    m(3,'Tam giác có hai cạnh dài 5 và 7, góc xen giữa 90°. Cạnh đối diện góc đó dài bao nhiêu?','√74~12~√24~2','Định lý Pythagore cho bình phương cạnh huyền bằng 25 + 49.'),
    tf(16,'Xét chi phí C(x) = x² − 10x + 50 với 0 ≤ x ≤ 8.',[
      ['C′(x) = 2x − 10.',true,'Lấy đạo hàm từng hạng.'],
      ['C đồng biến trên (0, 5).',false,'Đạo hàm âm trên khoảng này.'],
      ['Chi phí nhỏ nhất bằng 25.',true,'C = (x − 5)² + 25.'],
      ['C(8) = 34.',true,'Tính 64 − 80 + 50 = 34.']]),
    tf(17,'Mực chất lỏng trong bể được mô hình hóa bằng h(t) = 2t + t² (cm) với 0 ≤ t ≤ 3 phút.',[
      ['Tốc độ thay đổi mực chất lỏng là 2 + 2t (cm/phút).',true,'Đây là đạo hàm của h.'],
      ['Sau 1 phút, mực chất lỏng cao 2 cm.',false,'h(1) = 2 + 1 = 3 cm.'],
      ['Mực chất lỏng tăng thêm 12 cm từ phút thứ nhất đến phút thứ ba.',true,'Hiệu h(3) − h(1) = 15 − 3 = 12 cm.'],
      ['Tích phân của tốc độ thay đổi từ 0 đến 3 bằng 9 cm.',false,'Tích phân bằng h(3) − h(0) = 15 cm.']]),
    tf(19,'Trong Oxyz, cho A(0, 0, 2), B(2, 0, 0), xét đường thẳng AB và mặt phẳng P: z = 1.',[
      ['Vectơ (1, 0, −1) là một vectơ chỉ phương của AB.',true,'Vectơ AB = (2, 0, −2).'],
      ['AB song song với P.',false,'Tọa độ z thay đổi dọc theo AB nên AB cắt P.'],
      ['Giao điểm của AB và P có tọa độ (1, 0, 1).',true,'Điểm này là trung điểm của AB và có z = 1.'],
      ['Khoảng cách từ A đến P bằng 2.',false,'Khoảng cách bằng |2 − 1| = 1.']]),
    tf(21,'Một lớp có 20 em đi xe đạp, trong đó 12 em mang áo mưa. Trong 20 em còn lại có 8 em mang áo mưa. Chọn đều ngẫu nhiên một em.',[
      ['Xác suất em được chọn mang áo mưa là 1/2.',true,'Có 20 em mang áo mưa trong 40 em.'],
      ['Biết em được chọn đi xe đạp, xác suất mang áo mưa là 0,3.',false,'Trong 20 em đi xe đạp có 12 em mang áo mưa, tỉ lệ 0,6.'],
      ['Xác suất vừa đi xe đạp vừa mang áo mưa là 0,6.',false,'Có 12 trường hợp trong 40 em, tỉ lệ 0,3.'],
      ['Biết em được chọn mang áo mưa, xác suất đi xe đạp là 0,6.',true,'Trong 20 em mang áo mưa có 12 em đi xe đạp.']]),
    short(16,'Một tấm biển hình chữ nhật có diện tích 36 m². Tìm chu vi nhỏ nhất của tấm biển, tính bằng mét.',24,'Với hai cạnh a, b, ta có a + b ≥ 2√ab = 12. Chu vi nhỏ nhất 24 m khi a = b = 6.'),
    short(17,'Một vật chuyển động với vận tốc v(t) = 6t − 12 (m/s) từ t = 0 đến t = 5. Tính quãng đường theo mét.',39,'Vận tốc đổi dấu tại 2. Dùng nguyên hàm 3t² − 12t, lấy |−12 − 0| + |15 − (−12)| = 39.'),
    short(19,'Một mặt cầu đi qua A(2, 3, 4) và có tâm I(2, 0, 0). Tính bán kính theo đơn vị tọa độ.',5,'IA = √(0² + 3² + 4²) = 5.'),
    short(20,'Mẫu ghép nhóm có các khoảng [0, 4), [4, 8), [8, 12) với tần số 5, 10, 5. Tính phương sai ghép nhóm.',8,'Ba đại diện là 2, 6, 10, trung bình bằng 6. Phương sai là (5 × 16 + 10 × 0 + 5 × 16)/20 = 8.'),
    short(21,'Có 100 bài nộp, gồm 60 bài trực tuyến. Trong 25 bài nộp muộn, có 15 bài trực tuyến. Biết một bài được chọn ngẫu nhiên nộp muộn, tính xác suất bài đó nộp trực tuyến theo phần trăm.',60,'Trong 25 bài muộn có 15 bài trực tuyến. Tính 15/25 × 100 = 60.'),
    short(9,'Một người gửi 200 triệu đồng với lãi kép 5% mỗi năm. Sau hai năm có bao nhiêu triệu đồng? Không rút hoặc gửi thêm.',220.5,'Số dư sau hai năm bằng 200 × 1,05² = 220,5 triệu đồng.')
  ];
}

function paperEleven(){
  const m=(id,p,opts,e)=>mc(id,p,opts.split('~'),e,(id+p.length)%4);
  const t=(id,p,items)=>tf(id,p,items.map(([statement,value,why])=>[statement,Boolean(value),why]));
  const s=short;
  return [
    m(16,'Cho f′(x) = (x − 2)(x + 1). Trên khoảng nào f nghịch biến?','(−1, 2)~(−∞, −1)~(2, +∞)~(−∞, 2)','Tích hai thừa số âm khi −1 < x < 2.'),
    m(16,'Đồ thị y = (x² + 2)/(x − 1) có tiệm cận xiên nào?','y = x + 1~y = x − 1~y = x + 2~y = 1','Chia đa thức được x + 1 dư 3.'),
    m(16,'Giá trị lớn nhất của f(x) = −(x − 3)² + 7 trên [0, 5] là bao nhiêu?','7~5~−2~10','Đỉnh x = 3 thuộc đoạn và cho giá trị 7.'),
    m(17,'Tính tích phân của 2x + 1 trên [0, 2].','6~4~5~3','Nguyên hàm x² + x cho giá trị 6.'),
    m(17,'Một nguyên hàm của cos(3x) là gì?','sin(3x)/3~3sin(3x)~−sin(3x)/3~sin x/3','Lấy đạo hàm sin(3x)/3 được cos(3x).'),
    m(18,'Cho u = (1, 2, 2), v = (2, −1, 0). Góc giữa u và v bằng bao nhiêu?','90°~0°~60°~45°','Tích vô hướng bằng 2 − 2 + 0 = 0.'),
    m(19,'Mặt phẳng 2x + y − 2z = 4 có vectơ pháp tuyến nào?','(2, 1, −2)~(2, −1, 2)~(1, 2, −2)~(2, 1, 4)','Các hệ số của x, y, z tạo thành vectơ pháp tuyến.'),
    m(19,'Mặt cầu tâm (1, −2, 3), bán kính 4 có phương trình nào?','(x − 1)² + (y + 2)² + (z − 3)² = 16~(x + 1)² + (y − 2)² + (z + 3)² = 4~(x − 1)² + (y + 2)² + (z − 3)² = 4~x² + y² + z² = 16','Dùng tâm và bình phương bán kính.'),
    m(20,'Hai nhóm ghép có tần số bằng nhau, trung điểm 5 và 9. Trung bình ghép nhóm bằng bao nhiêu?','7~5~9~14','Hai nhóm cân bằng nên lấy trung bình của 5 và 9.'),
    m(21,'P(B) = 0,25 và P(A ∩ B) = 0,1. Tính P(A ∣ B).','0,4~0,15~0,35~0,1','Chia 0,1 cho 0,25.'),
    m(8,'Trong [0, 2π), phương trình cos x = −1 có nghiệm nào?','π~0~π/2~3π/2','Cosin đạt −1 tại π.'),
    m(6,'Chọn 2 bạn từ 7 bạn để dự thi. Số cách chọn là bao nhiêu?','21~14~42~49','C(7, 2) = 7 × 6 / 2.'),
    t(16,'Cho f(x) = x³ − 3x.',[
      ['f′(x) = 3x² − 3.',true,'Lấy đạo hàm.'],
      ['f đồng biến trên (−1, 1).',false,'Đạo hàm âm trong khoảng này.'],
      ['f đạt cực đại tại x = −1.',true,'Đạo hàm đổi từ dương sang âm.'],
      ['f(2) = 2.',true,'Tính 8 − 6.']]),
    t(17,'Xét hàm F(x) = x² + 2x trên [0, 3].',[
      ['F′(x) = 2x + 2.',true,'Lấy đạo hàm từng hạng tử.'],
      ['F tăng trên [0, 3].',true,'Đạo hàm dương trên đoạn.'],
      ['Tích phân của 2x + 2 từ 0 đến 3 bằng 15.',true,'F(3) − F(0) = 15.'],
      ['Diện tích dưới đồ thị F trên [0, 3] bằng 15.',false,'Diện tích là tích phân của x² + 2x, bằng 18.']]),
    t(19,'Trong Oxyz, cho mặt phẳng P: x + y + z = 4 và điểm A(1, 1, 2).',[
      ['A thuộc P.',true,'Tọa độ thỏa phương trình.'],
      ['(1, 1, 1) là vectơ pháp tuyến của P.',true,'Đọc ba hệ số của x, y, z.'],
      ['Khoảng cách từ O đến P bằng 4/√3.',true,'Dùng công thức khoảng cách điểm đến mặt phẳng.'],
      ['Mặt phẳng 2x + 2y + 2z = 8 song song và phân biệt với P.',false,'Hai phương trình mô tả cùng một mặt phẳng.']]),
    t(21,'Một túi có 4 bi đỏ và 6 bi xanh. Rút hai viên liên tiếp không hoàn lại.',[
      ['Xác suất viên đầu màu đỏ là 0,4.',true,'Có 4 trong 10 viên đỏ.'],
      ['Biết viên đầu đỏ, xác suất viên sau xanh bằng 2/3.',true,'Sau khi rút đỏ còn 6 xanh trong 9 viên.'],
      ['Xác suất hai viên đều đỏ bằng 0,16.',false,'Là (4/10)(3/9) = 2/15.'],
      ['Xác suất viên thứ hai đỏ bằng xác suất viên đầu đỏ.',true,'Mỗi vị trí rút đều có xác suất bi đỏ bằng 4/10.']]),
    s(16,'Một hình chữ nhật có chu vi 32 cm. Tìm diện tích lớn nhất theo cm².',64,'Nửa chu vi bằng 16. Diện tích đạt lớn nhất khi hình vuông cạnh 8, nên S = 64.'),
    s(17,'Một xe có vận tốc v(t) = 3t² − 6t (m/s), 0 ≤ t ≤ 3. Tính quãng đường xe đi được.',8,'Vận tốc đổi dấu tại t = 2. Nguyên hàm là t³ − 3t². Quãng đường từ 0 đến 2 là 4 m và từ 2 đến 3 là 4 m.'),
    s(18,'Cho A(0, 1, 2), B(2, 4, 6). Tìm bình phương độ dài AB.',29,'Vectơ AB = (2, 3, 4), bình phương độ dài là 4 + 9 + 16.'),
    s(19,'Tính khoảng cách từ O đến mặt phẳng 2x − 2y + z = 6.',2,'Khoảng cách bằng 6/√(4 + 4 + 1) = 2.'),
    s(20,'Mẫu ghép nhóm có các trung điểm 2, 6, 10 với tần số 1, 2, 1. Tính phương sai.',8,'Trung bình bằng 6. Phương sai là [16 + 0 + 16]/4 = 8.'),
    s(21,'Trong 100 sản phẩm, 60 do A làm và 40 do B làm. Tỉ lệ lỗi lần lượt 2% và 5%. Biết sản phẩm lỗi, xác suất do B làm là bao nhiêu phần trăm?',62.5,'Lỗi từ B chiếm 0,4 × 0,05 = 0,02. Tổng xác suất lỗi là 0,012 + 0,02 = 0,032. Tỉ lệ là 0,02/0,032 = 62,5%.'),
  ];
}

function paperTwelve(){
  const m=(id,p,opts,e)=>mc(id,p,opts.split('~'),e,(id+p.length)%4);
  const t=(id,p,items)=>tf(id,p,items.map(([statement,value,why])=>[statement,Boolean(value),why]));
  const s=short;
  return [
    m(16,'Cho f(x) = x³ − 3x². Hàm số đạt cực tiểu tại hoành độ nào?','2~0~1~3','f′(x) = 3x(x − 2), đạo hàm đổi từ âm sang dương tại x = 2.'),
    m(16,'Với f(x) = x² − 6x, khoảng nghịch biến lớn nhất là khoảng nào?','(−∞, 3)~(3, +∞)~(−∞, +∞)~(0, 3)','f′(x) = 2x − 6 < 0 khi x < 3.'),
    m(16,'Giá trị lớn nhất của f(x) = −(x − 1)² + 5 trên [−2, 3] là bao nhiêu?','5~4~−4~9','Đỉnh x = 1 thuộc đoạn và cho giá trị 5.'),
    m(17,'Tính tích phân của 4x + 2 trên [0, 1].','4~3~2~5','Nguyên hàm 2x² + 2x cho giá trị 4.'),
    m(17,'Một nguyên hàm của cos(2x) là gì?','sin(2x)/2~2sin(2x)~−sin(2x)/2~sin x/2','Đạo hàm của sin(2x)/2 bằng cos(2x).'),
    m(18,'Cho u = (1, 2, −1), v = (2, 0, 2). Góc giữa u và v bằng bao nhiêu?','90°~0°~60°~45°','Tích vô hướng bằng 2 + 0 − 2 = 0.'),
    m(19,'Mặt phẳng 2x − y + 2z = 4 có vectơ pháp tuyến nào?','(2, −1, 2)~(2, 1, 2)~(2, −1, 4)~(1, 2, −1)','Lấy các hệ số của x, y, z.'),
    m(19,'Mặt cầu tâm I(0, 1, −2), bán kính 3 có phương trình nào?','x² + (y − 1)² + (z + 2)² = 9~x² + (y + 1)² + (z − 2)² = 9~x² + (y − 1)² + (z + 2)² = 3~(x − 1)² + y² + (z + 2)² = 9','Thay tọa độ tâm và bình phương bán kính vào phương trình mặt cầu.'),
    m(20,'Hai nhóm có trung điểm 2 và 8 với tần số bằng nhau. Trung bình ghép nhóm bằng bao nhiêu?','5~4~6~10','Hai tần số bằng nhau nên lấy (2 + 8)/2 = 5.'),
    m(21,'P(B) = 0,6 và P(A ∩ B) = 0,18. Tính P(A | B).','0,3~0,42~0,78~0,18','P(A | B) = 0,18/0,6 = 0,3.'),
    m(8,'Trong [0, 2π), nghiệm của cos x = 1 là gì?','0~π~2π~π/2','Các nghiệm tổng quát là 2kπ; trong khoảng đã cho chỉ có 0.'),
    m(6,'Chọn 2 học sinh từ 9 học sinh. Có bao nhiêu cách chọn?','36~18~72~81','C(9, 2) = 9 × 8 / 2 = 36.'),
    t(16,'Cho f(x) = x² − 4x.',[
      ['f′(x) = 2x − 4.',true,'Lấy đạo hàm.' ],
      ['f nghịch biến trên (−∞, 2).',true,'Đạo hàm âm khi x < 2.' ],
      ['f đạt giá trị nhỏ nhất tại x = 2.',true,'Đây là parabol mở lên, đỉnh tại x = 2.' ],
      ['f(3) = 3.',false,'f(3) = 9 − 12 = −3.' ]]),
    t(17,'Xét F(x) = x³/3 + x trên [0, 2].',[
      ['F′(x) = x² + 1.',true,'Lấy đạo hàm.' ],
      ['F đồng biến trên [0, 2].',true,'F′ luôn dương trên đoạn.' ],
      ['Tích phân của x² + 1 từ 0 đến 2 bằng 14/3.',true,'Nguyên hàm là x³/3 + x.' ],
      ['Diện tích dưới đồ thị F trên [0, 2] bằng 14/3.',false,'14/3 là tích phân của F′; tích phân của F là 10/3.' ]]),
    t(19,'Trong Oxyz, cho P: x + y − 2z = 3.',[
      ['(1, 1, −2) là vectơ pháp tuyến của P.',true,'Đọc các hệ số.' ],
      ['Gốc tọa độ O thuộc P.',false,'Thay O được 0, không bằng 3.' ],
      ['Khoảng cách từ O đến P bằng 3/√6.',true,'Áp dụng công thức khoảng cách điểm đến mặt phẳng.' ],
      ['Mặt phẳng 2x + 2y − 4z = 6 trùng với P.',true,'Phương trình nhận được bằng cách nhân hai vế với 2.' ]]),
    t(21,'Một túi có 3 bi đỏ và 7 bi trắng. Rút hai viên liên tiếp không hoàn lại.',[
      ['Xác suất viên đầu màu đỏ là 0,3.',true,'Có 3 trong 10 viên đỏ.' ],
      ['Biết viên đầu đỏ, xác suất viên sau trắng bằng 7/9.',true,'Còn 7 viên trắng trong 9 viên.' ],
      ['Xác suất cả hai viên đều đỏ bằng 0,2.',false,'Là (3/10)(2/9) = 1/15.' ],
      ['Xác suất viên thứ hai màu trắng bằng 0,7.',true,'Mỗi vị trí rút có cùng xác suất bi trắng là 7/10.' ]]),
    s(16,'Hình chữ nhật có diện tích 49 cm². Tìm chu vi nhỏ nhất theo cm.',28,'Với diện tích cố định, chu vi nhỏ nhất khi hình chữ nhật là hình vuông cạnh 7 cm; chu vi bằng 28 cm.'),
    s(17,'Một vật có vận tốc v(t) = 2t − 4 (m/s) trên [0, 4]. Tính quãng đường vật đi được.',8,'Vật đổi chiều tại t = 2. Mỗi chặng dài 4 m nên tổng quãng đường là 8 m.'),
    s(18,'Cho A(1, 1, 1), B(3, 4, 5). Tìm bình phương độ dài AB.',29,'Vectơ AB = (2, 3, 4), bình phương độ dài bằng 4 + 9 + 16.'),
    s(19,'Tính khoảng cách từ A(1, 2, 0) đến mặt phẳng 2x + 2y + z = 9.',1,'Khoảng cách bằng |2 + 4 − 9|/√(4 + 4 + 1) = 1.'),
    s(20,'Mẫu ghép nhóm có trung điểm 1, 5, 9 và tần số 1, 2, 1. Tính phương sai.',8,'Trung bình bằng 5. Phương sai là (16 + 0 + 16)/4 = 8.'),
    s(21,'Một bệnh có tỉ lệ 20%. Xét nghiệm dương tính ở 80% người mắc bệnh và 20% người không mắc. Biết kết quả dương tính, tính xác suất người đó mắc bệnh theo phần trăm.',50,'Bayes: 0,8×0,2 / (0,8×0,2 + 0,2×0,8) = 1/2, tức 50%.'),
  ];
}

const paperElevenFull=paperEleven();
const archivedElevenQuestions=paperElevenFull.slice(22).map((q,i)=>({...q,id:`e11-${i+22}`}));
const paperElevenCurrent=paperElevenFull.slice(0,22);
const seniorTemplates = [
  n=>[`Tìm giá trị nhỏ nhất của f(x) = 2(x − ${n})² + ${n+3} trên ℝ.`,[n+3,n,n+4,2*n+6], 'Bình phương bằng 0 tại x = '+n+'.'],
  n=>[`Tính tích phân của 6x + ${n} trên [0, 2].`,[12+2*n,6+2*n,12+n,12+3*n],`Nguyên hàm 3x² + ${n}x cho kết quả ${12+2*n}.`],
  n=>[`Tính tích vô hướng của u = (${n}, 2, −1) và v = (2, 3, 4).`,[2*n+2,2*n,2*n+6,2*n+10],`Nhân theo tọa độ: 2 × ${n} + 6 − 4.`],
  n=>[`Mặt cầu (x − 1)² + (y + 2)² + z² = ${n*n} có bán kính bằng bao nhiêu?`,[n,n+1,n-1,n*n],`Bán kính là căn bậc hai của ${n*n}.`],
  n=>[`Hai nhóm có tần số bằng nhau và trung điểm ${n}, ${3*n}. Tính độ lệch chuẩn ghép nhóm.`,[n,2*n,3*n,n*n],`Trung bình là ${2*n}. Mỗi trung điểm cách trung bình ${n}, nên độ lệch chuẩn bằng ${n}.`],
  n=>[`Trong ${4*n+10} phiếu dự thi có ${n} phiếu của lớp A. Chọn ngẫu nhiên một phiếu trong nhóm này. Xác suất chọn phiếu của A là bao nhiêu?`,[`${n}/${4*n+10}`,`${n+1}/${4*n+10}`,`1/${4*n+10}`,`${3*n+10}/${4*n+10}`],`Có ${n} phiếu thuận lợi trên ${4*n+10} phiếu đồng khả năng.`]
];
function expandedPaper(seed){
  const n=seed+10, r=1+(n-1)%50, m=(topic,prompt,options,why)=>mc(topic,prompt,options,why,seed+topic);
  const p=(topic,offset=0)=>m(topic,...(extra[topic]??seniorTemplates[topic-16])(n+offset));
  const assertions=[
    tf(16,`Cho f(x) = (x − ${n})² + 1.`,[
      [`f(${n}) = 1.`,true,'Thay trực tiếp.'],
      [`f′(x) = 2(x − ${n}).`,true,'Dùng đạo hàm hàm hợp.'],
      [`f đồng biến trên (−∞, ${n}).`,false,'Đạo hàm âm trên khoảng đó.'],
      ['Giá trị nhỏ nhất của f bằng 0.',false,'Bình phương nhỏ nhất bằng 0 nên f nhỏ nhất bằng 1.']]),
    tf(17,`Một vật có vận tốc v(t) = ${n} − 2t (m/s) với 0 ≤ t ≤ 4.`,[
      [`v(0) = ${n}.`,true,'Thay t = 0.'],
      ['Gia tốc bằng 2 m/s².',false,'Đạo hàm của vận tốc bằng −2.'],
      [`Quãng đường đi được là ${4*n-16} m.`,true,'Vận tốc dương, lấy tích phân trên [0, 4].'],
      [`Vận tốc trung bình là ${n-2} m/s.`,false,`Chia quãng đường cho 4 được ${n-4}.`]]),
    tf(19,`Cho mặt phẳng P: 2x + y + 2z = ${3*n} và A(0, ${3*n}, 0).`,[
      ['A thuộc P.',true,'Tọa độ A thỏa phương trình.'],
      ['(2, 1, 2) là vectơ pháp tuyến của P.',true,'Đọc hệ số của x, y, z.'],
      ['P đi qua gốc tọa độ.',false,'Vế phải khác 0.'],
      [`Khoảng cách từ O đến P là ${3*n}.`,false,`Chia ${3*n} cho độ dài vectơ pháp tuyến (3), được ${n}.`]]),
    tf(21,`Hộp có ${n} bi đỏ và ${n+2} bi xanh. Rút hai bi lần lượt, không hoàn lại.`,[
      [`Xác suất viên đầu đỏ là ${n}/${2*n+2}.`,true,'Chia số bi đỏ cho tổng số bi.'],
      ['Hai lần rút độc lập.',false,'Lần đầu làm thay đổi thành phần của hộp.'],
      [`Biết viên đầu đỏ, xác suất viên sau xanh là ${n+2}/${2*n+1}.`,true,'Số bi xanh giữ nguyên, tổng số giảm một.'],
      ['Xác suất viên thứ hai đỏ lớn hơn xác suất viên đầu đỏ.',false,'Hai vị trí có cùng xác suất đỏ do tính đối xứng.']])
  ];
  return [
    p(16), m(16,`Tìm cực đại của f(x) = −x² + ${2*n}x.`,[n*n,n,2*n,-n*n],`Viết f(x) = ${n*n} − (x − ${n})².`),
    p(17), m(17,`Tìm một nguyên hàm của ${2*n}x.`,[`${n}x²`,`${2*n}x²`,`${n}x`,`${n}x³`],'Lấy đạo hàm của đáp án để đối chiếu.'),
    p(18), p(19), m(19,`Tính khoảng cách từ O đến mặt phẳng x + 2y + 2z = ${6*n}.`,[2*n,n,3*n,6*n],`Chia ${6*n} cho √(1 + 4 + 4) = 3.`),
    p(20), p(21), p(9), p(11), p(6),
    ...assertions.map(q=>({...q,items:q.items.map((_,i)=>q.items[(i+seed+q.topic)%4])})),
    short(16,`Hình chữ nhật có chu vi ${4*n} cm. Tính diện tích lớn nhất (cm²).`,n*n,`Với chu vi cố định, hình vuông cạnh ${n} cho diện tích lớn nhất.`),
    short(17,`Tốc độ cấp nước q(t) = ${n}t + 3 lít/phút. Tính lượng nước trong 2 phút đầu (lít).`,2*n+6,`Tích phân trên [0, 2] cho ${2*n} + 6.`),
    short(18,`Tính bình phương độ dài vectơ (${n}, −2, 3).`,n*n+13,`Cộng bình phương các tọa độ: ${n}² + 4 + 9.`),
    short(19,`Cho đường thẳng x = 1 + 2t, y = t, z = 3 + t. Tìm hoành độ giao điểm với z = ${n+3}.`,1+2*n,`Từ phương trình z suy ra t = ${n}. Thế vào x.`),
    short(20,`Hai nhóm tần số bằng nhau có trung điểm 4 và ${4+2*n}. Tính phương sai ghép nhóm.`,n*n,`Mỗi trung điểm cách trung bình ${n}. Phương sai là ${n}².`),
    short(21,`A và B sản xuất cùng số lượng. Tỉ lệ lỗi của A và B lần lượt là ${r}% và ${2*r}%. Trong nhóm hàng lỗi, bao nhiêu phần trăm đến từ B? Làm tròn đến một chữ số thập phân.`,66.7,`Theo Bayes, xác suất là ${2*r}/(${r} + ${2*r}) = 2/3, tương ứng 66,7% sau khi làm tròn.`)
  ];
}

function buildPractice(topic, count){
  const template=extra[topic]??seniorTemplates[topic-16];
  return Array.from({length:count},(_,i)=>{
    const [prompt,options,why]=template(53+i);
    const answer=options[0];
    const question=typeof answer==='number' && i%3===1
      ? short(topic,prompt,answer,why)
      : mc(topic,prompt,options,why,i+topic);
    return {...question,id:`v12-${topic}-${i}`};
  });
}


const forms13=[
 n=>['Hai tập hợp có '+(n+8)+' và '+(n+5)+' phần tử. Giao có '+n+' phần tử. Tìm số phần tử của hợp.', n+13, 'Cộng số phần tử hai tập rồi trừ số phần tử giao.'],
 n=>['Với x, y ≥ 0, x+y ≤ '+n+' và x ≤ '+(n-2)+', tìm giá trị lớn nhất của 3x+y.',3*n-4,'Viết 3x+y = 2x+(x+y). Hai cận trên cùng đạt khi x='+ (n-2)+' và y=2.'],
 n=>['Parabol y=x²−'+(2*n)+'x+c đi qua ('+n+', 4). Tính c.',n*n+4,'Thế tọa độ điểm vào phương trình.'],
 n=>['Tam giác có hai cạnh kề góc 120° cùng dài '+n+'. Tìm bình phương cạnh đối diện góc 120°.',3*n*n,'Dùng định lý côsin với cos 120° = −1/2.'],
 n=>['Điểm M trên Ox cách đều A(0, 2) và B('+(2*n)+', 2). Tìm hoành độ M.',n,'M thuộc đường trung trực của AB, qua trung điểm của AB.'],
 n=>['Elip có bán trục lớn '+(5*n)+' và bán trục nhỏ '+(3*n)+'. Tính khoảng cách giữa hai tiêu điểm.',8*n,'Tiêu cự bằng 2√(a²−b²).'],
 n=>['Trong '+n+' học sinh, chọn một lớp trưởng và một lớp phó khác nhau. Có bao nhiêu cách?',n*(n-1),'Chọn lần lượt hai chức vụ.'],
 n=>['Trung bình của 5 số là '+n+'. Bỏ số '+(n+8)+' thì trung bình mới bằng bao nhiêu?',n-2,'Lấy tổng ban đầu trừ số bị bỏ rồi chia cho 4.'],
 n=>['Đếm số nghiệm sin x = 1 trong [0, '+(2*n)+'π).',n,'Mỗi chu kỳ dài 2π có một nghiệm π/2 + 2kπ.'],
 n=>['Cấp số cộng có tổng '+n+' số hạng đầu bằng '+(n*(n+2))+' và công sai 2. Tìm số hạng đầu.',3,'Dùng Sₙ = n(u₁+n−1).'],
 n=>['Cho f(x)=(x²−'+(n*n)+')/(x−'+n+') khi x khác '+n+'. Cần đặt f('+n+') bằng bao nhiêu để hàm liên tục?',2*n,'Rút gọn phân thức thành x+'+n+' và tính giới hạn.'],
 n=>['Giải log₂(x−'+n+') + log₂ 4 = 5.',n+8,'Suy ra log₂(x−'+n+')=3, nên biểu thức trong lôgarit bằng 8.'],
 n=>['Tìm tung độ giao điểm của tiếp tuyến của y=x² tại x='+n+' với Oy.',-n*n,'Tiếp tuyến tại x=a có phương trình y=2ax−a². Cho x=0.'],
 n=>['M, N là trung điểm của SA, SB trong hình chóp S.ABC. Biết MN='+n+'. Tính AB.',2*n,'MN là đường trung bình của tam giác SAB.'],
 n=>['Hình hộp chữ nhật có ba kích thước '+n+', '+(2*n)+', '+(3*n)+'. Tính bình phương đường chéo không gian.',14*n*n,'Cộng bình phương ba kích thước.'],
 n=>['Gieo độc lập hai xúc xắc cùng có '+n+' mặt đánh số từ 1. Đếm kết quả có đúng một mặt 1.',2*(n-1),'Chọn xúc xắc ra 1 theo 2 cách, chiếc còn lại có '+(n-1)+' cách.'],
 n=>['Hình chữ nhật có hai đỉnh dưới trên Ox và hai đỉnh trên thuộc y='+(3*n*n)+'−x², đối xứng qua Oy. Tìm nửa chiều rộng để diện tích lớn nhất.',n,'Diện tích S(x)=2x('+(3*n*n)+'−x²). Đạo hàm đổi từ dương sang âm tại x='+n+'.'],
 n=>['Tính diện tích giữa y=x−'+n+' và trục Ox trên [0, '+(2*n)+'].',n*n,'Chia miền thành hai tam giác vuông có đáy và chiều cao cùng bằng '+n+'.'],
 n=>['Cho u=(1, '+n+', 2), v=(a, 2, −1). Tìm a để u và v vuông góc.',2-2*n,'Cho tích vô hướng a+2×'+n+'−2 bằng 0.'],
 n=>['Đường thẳng x=2t, y=1+t, z=t cắt mặt phẳng x+y+z='+(4*n+1)+'. Tìm hoành độ giao điểm.',2*n,'Thế vào mặt phẳng được 1+4t='+(4*n+1)+', rồi tính x=2t.'],
 n=>['Ba nhóm có trung điểm 0, '+n+', '+(2*n)+' và tần số 1, 2, 1. Tính hai lần phương sai.',n*n,'Trung bình bằng '+n+'. Hai nhóm ngoài có bình phương độ lệch bằng '+(n*n)+' và mỗi nhóm chiếm 1/4.'],
 n=>['Hai hộp A và B có cùng tổng số bi. A có '+n+' bi đỏ và 2 bi xanh. B có '+(n-1)+' bi đỏ và 3 bi xanh. Chọn ngẫu nhiên một hộp, rút một bi. Biết bi xanh, tính xác suất đã chọn B theo phần trăm.',60,'Hai hộp cùng kích thước và được chọn đều. Theo Bayes, xác suất là 3/(2+3) = 60%.']
];
function make13(topic,n,numeric){
  const [prompt,answer,why]=forms13[topic](n);
  if(numeric) return short(topic,prompt,answer,why);
  const k=Math.max(1,Math.floor(Math.abs(answer)/8));
  return mc(topic,prompt,[answer,answer+k,answer+2*k,answer-k],why,n+topic);
}
function paper13(i){
  const paper=expandedPaper(i+38);
  const topicsMC=[16,2,17,12,18,19,5,20,21,9,11,6];
  topicsMC.forEach((topic,j)=>{paper[j]=make13(topic,900+i+j,false);});
  paper[21]=short(21,'Hộp A có '+(900+i)+' bi đỏ và 4 bi xanh. Hộp B có '+(900+i)+' bi đỏ và 6 bi xanh. Chọn hộp A với xác suất 60%, hộp B với xác suất 40%. Hãy tính xác suất chọn hộp A nếu biết bi rút ra màu xanh, làm tròn đến phần trăm nguyên.',50,'Theo Bayes, tử số là 0,6×4/('+(904+i)+'), mẫu số là tử số cộng 0,4×6/('+(906+i)+'). Kết quả hơi lớn hơn 50% và làm tròn thành 50%.');
  return paper;
}

const forms14=[
 n=>['Trong lớp có '+(n+14)+' học sinh, '+(n+6)+' biết bơi, '+(n+4)+' biết đạp xe và '+(n+1)+' biết cả hai. Bao nhiêu học sinh không thuộc nhóm nào?',5,'Số em thuộc ít nhất một nhóm là '+(n+9)+'. Lấy sĩ số trừ số đó.'],
 n=>['Tìm giá trị nhỏ nhất của x+2y khi x,y ≥ 0, x+y ≥ '+n+' và y ≥ 3.',n+3,'Viết x+2y=(x+y)+y. Cận dưới đạt tại x='+(n-3)+', y=3.'],
 n=>['Parabol y=x²−'+(2*n)+'x+q tiếp xúc trục Ox. Tìm q.',n*n,'Tại đỉnh x='+n+', tung độ bằng 0 nên q=x² tại hoành độ đỉnh.'],
 n=>['Tam giác có một cạnh dài '+n+' cm, góc đối diện 30°. Tìm bán kính ngoại tiếp (cm).',n,'Định lý sin cho R=a/(2 sin 30°)=a.'],
 n=>['Đường thẳng đi qua (0, '+n+') và (2, '+(n+6)+'). Tính tung độ của điểm trên đường thẳng có hoành độ 5.',n+15,'Hệ số góc bằng 6/2=3. Thế x=5 vào y=3x+'+n+'.'],
 n=>['Elip có tiêu điểm (±'+(3*n)+', 0) và đi qua ('+(5*n)+', 0). Tính độ dài trục nhỏ.',8*n,'a='+5*n+', c='+3*n+'. Suy ra b=√(a²−c²)='+4*n+' và trục nhỏ dài 2b.'],
 n=>['Trong '+n+' học sinh có hai bạn A và B. Chọn ba bạn, trong đó bắt buộc có A và không có B. Có bao nhiêu cách?',(n-2)*(n-3)/2,'Chọn thêm hai trong '+(n-2)+' học sinh còn lại.'],
 n=>['Mẫu đã sắp xếp gồm '+n+', '+(n+2)+', '+(n+4)+', '+(n+8)+'. Tìm trung vị.',n+3,'Lấy trung bình của hai giá trị ở giữa.'],
 n=>['Có bao nhiêu nghiệm cos x = 1/2 trên đoạn [0, '+(2*n)+'π]?',2*n,'Mỗi chu kỳ có hai nghiệm và hai đầu đoạn đều không là nghiệm.'],
 n=>['Một cấp số cộng có u₃='+n+' và u₇='+(n+12)+'. Tính tổng 9 số hạng đầu.',9*(n+6),'Công sai bằng 3. Tổng 9 số hạng bằng 9 lần số hạng giữa u₅.'],
 n=>['Tính giới hạn của (√(x+'+(n*n)+')−'+n+')/x khi x → 0. Cho đáp số bằng nghịch đảo của giới hạn.',2*n,'Nhân liên hợp, giới hạn bằng 1/(√(n²)+n)=1/'+(2*n)+'.'],
 n=>['Giải 3ˣ⁻ⁿ = 81 với n='+n+'.',n+4,'Vì 81=3⁴ nên x−n=4.'],
 n=>['Tính hệ số góc tiếp tuyến của y=(x²+1)² tại x='+n+'.',4*n*(n*n+1),'Áp dụng quy tắc hàm hợp, y′=4x(x²+1).'],
 n=>['Trong hình chóp S.ABC, điểm M thuộc SA, N thuộc SB, SM/SA=SN/SB=2/3. Biết AB='+3*n+'. Tìm MN.',2*n,'Tam giác SMN đồng dạng với SAB theo tỉ số 2/3.'],
 n=>['Hình chóp có chiều cao '+n+' và diện tích đáy '+(6*n)+'. Tính thể tích.',2*n*n,'Thể tích bằng một phần ba tích diện tích đáy với chiều cao.'],
 n=>['Có '+n+' bi đỏ và '+n+' bi xanh. Rút đồng thời hai bi, tính xác suất hai bi khác màu dưới dạng phân số tối giản. Tìm mẫu số.',2*n-1,'Xác suất là n²/C(2n,2)=n/(2n−1). Hai số n và 2n−1 nguyên tố cùng nhau.'],
 n=>['Tấm bìa vuông cạnh '+8*n+' cm được cắt bốn hình vuông cạnh x ở bốn góc rồi gấp thành hộp. Tính 3x khi thể tích lớn nhất.',4*n,'V=x(8n−2x)². Trên 0<x<4n, V′=(8n−2x)(8n−6x), đổi dấu tại x=4n/3.'],
 n=>['Tính diện tích miền giới hạn bởi y=x² và y='+n+'x trên [0, '+n+']. Cho đáp số bằng 6 lần diện tích.',n**3,'Tích phân nx−x² từ 0 đến n bằng n³/6.'],
 n=>['A(2, '+n+', 0), B(4, 0, 2), C(0, 0, '+2*n+'). Tính tổng ba tọa độ trọng tâm tam giác ABC.',n+8/3,'Lấy tổng các tọa độ của ba điểm rồi chia cho 3.'],
 n=>['Mặt phẳng P: x+2y+2z=0. Mặt cầu tâm ('+3*n+',0,0), bán kính bằng khoảng cách từ tâm đến P. Tính bình phương bán kính.',n*n,'Khoảng cách đến P bằng 3n/√(1+4+4)=n.'],
 n=>['Mẫu ghép nhóm có hai trung điểm '+n+' và '+4*n+' với tần số 2 và 1. Tính phương sai.',2*n*n,'Trung bình là 2n. Phương sai bằng (2n²+4n²)/3.'],
 n=>['Chọn đều một trong hai hộp A, B. Hộp A có '+n+' bi xanh và '+4*n+' bi đỏ. Hộp B có '+3*n+' bi xanh và '+2*n+' bi đỏ. Biết bi lấy ra màu xanh, xác suất chọn hộp B là bao nhiêu phần trăm?',75,'Hai hộp có cùng kích thước và xác suất được chọn bằng nhau. Bayes cho 3n/(n+3n)=75%.']
];
function question14(topic,n,numeric=false){
  const [prompt,value,why]=forms14[topic](n);
  const answer=topic===18?Math.round(value*100)/100:value;
  const wording=topic===18?prompt+' Làm tròn đến hàng phần trăm.':prompt;
  if(numeric) return short(topic,wording,answer,why);
  const step=topic===21?5:Math.max(1,Math.floor(Math.abs(answer)/10));
  return mc(topic,wording,[answer,answer+step,answer-step,answer+2*step],why,n+topic);
}
function paper14(i){
  const n=12+i;
  const choice=[0,3,4,7,8,9,11,12,16,17,19,20];
  const shortTopics=[12,16,17,18,19,21];
  const source=expandedPaper(100+i);
  const paper=[
    ...choice.map((topic,j)=>question14(topic,n+j)),
    ...source.slice(12,16),
    ...shortTopics.map((topic,j)=>question14(topic,n+30+j,true))
  ];
  return paper.map((q,j)=>({...q,level:j<8?'Cơ bản':j<16?'Thông hiểu':'Vận dụng'}));
}

const exams=[...Array.from({length:4},(_,i)=>exam(i+1)),...authoredPapers(),paperSeven().map((q,i)=>{
    if(q.type!=='tf') return q;
    const order=[[0,2,1,3],[1,0,2,3],[1,3,0,2],[0,1,3,2]][i-12];
    return {...q,items:order.map(index=>q.items[index])};
  }),paperEight(),paperNine(),paperTen(),paperElevenCurrent,paperTwelve(),...Array.from({length:38},(_,i)=>expandedPaper(i+1)),...Array.from({length:50},(_,i)=>paper13(i+1)),...Array.from({length:100},(_,i)=>paper14(i+1))]
  .map((paper,i)=>paper.map((q,j)=>({...q,id:`e${i+1}-${j}`})));


const newPractice=[[0, "Cho A = {1, 2, 3, 4} và B = {2, 4, 6}. Tìm hiệu A ∖ B.", ["{1, 3}", "{2, 4}", "{6}", "{1, 3, 6}"], "Giữ các phần tử của A không thuộc B."], [0, "Mệnh đề nào đúng?", ["Tồn tại một số nguyên âm có bình phương bằng 9.", "Mọi số nguyên có bình phương bằng 9.", "Mọi số nguyên âm có bình phương âm.", "Không tồn tại số hữu tỉ có bình phương bằng 9."], "Ví dụ, (−3)² = 9."], [1, "Điểm nào thuộc miền nghiệm chung của x + y ≤ 4 và x − y ≥ 1?", ["(3, 1)", "(1, 2)", "(3, 2)", "(0, 0)"], "Tại (3, 1), hai vế trái lần lượt là 4 và 2, cùng thỏa điều kiện."], [2, "Parabol y = x² − 5x + 6 cắt trục hoành tại hai điểm có hoành độ nào?", ["2 và 3", "−2 và −3", "1 và 6", "−1 và −6"], "Giải (x − 2)(x − 3) = 0."], [2, "Bất phương trình x² − 4 ≤ 0 có tập nghiệm nào?", ["[−2, 2]", "(−2, 2)", "(−∞, −2] ∪ [2, +∞)", "[0, 2]"], "Điều kiện x² ≤ 4 tương đương trị tuyệt đối của x ≤ 2."], [3, "Tam giác có a = 8 đối diện góc A = 30°. Bán kính đường tròn ngoại tiếp bằng bao nhiêu?", ["8", "4", "16", "2"], "Định lý sin cho a/sin A = 2R. Thay sin 30° = 1/2."], [4, "Đường thẳng qua (1, 2) và có vectơ pháp tuyến (2, −1) có phương trình nào?", ["2x − y = 0", "x + 2y = 5", "2x − y = 2", "x − 2y = −3"], "Dùng 2(x − 1) − (y − 2) = 0."], [5, "Elip x²/25 + y²/9 = 1 có hai tiêu điểm nào?", ["(−4, 0) và (4, 0)", "(−5, 0) và (5, 0)", "(0, −4) và (0, 4)", "(−3, 0) và (3, 0)"], "Trục lớn nằm trên Ox và c = √(25 − 9) = 4."], [6, "Từ bốn chữ số 1, 2, 3, 4, lập được bao nhiêu số có ba chữ số đôi một khác nhau?", ["24", "12", "64", "4"], "Ba vị trí lần lượt có 4, 3 và 2 cách chọn. Nhân được 24."], [6, "Hộp có ba bi đỏ và hai bi xanh. Rút đồng thời hai bi. Xác suất cả hai bi đỏ bằng bao nhiêu?", ["3/10", "2/5", "3/5", "1/5"], "Có C(3, 2) = 3 trường hợp thuận lợi trên C(5, 2) = 10 cách rút."], [7, "Tìm trung vị của mẫu 2, 4, 8, 10.", ["6", "4", "8", "5"], "Mẫu có số phần tử chẵn, lấy trung bình 4 và 8."], [7, "Làm tròn số 3,146 đến hàng phần trăm được số nào?", ["3,15", "3,14", "3,1", "3,146"], "Chữ số hàng phần nghìn là 6 nên tăng chữ số hàng phần trăm."], [8, "Giải cos x = 1/2 trên [0, 2π).", ["π/3 và 5π/3", "π/6 và 11π/6", "π/3 và 2π/3", "π/6 và 5π/6"], "Góc tham chiếu là π/3. Cosin dương ở góc phần tư I và IV."], [8, "Tập xác định của y = tan x loại bỏ những điểm nào?", ["π/2 + kπ, k nguyên", "kπ, k nguyên", "2kπ, k nguyên", "π/4 + kπ, k nguyên"], "Tan x = sin x/cos x và cos x bằng 0 tại π/2 + kπ."], [9, "Cấp số nhân có u₁ = 3, công bội 2. Tổng bốn số hạng đầu là bao nhiêu?", ["45", "24", "48", "21"], "Bốn số hạng là 3, 6, 12, 24. Cộng được 45."], [10, "Tính giới hạn của (x² − 9)/(x − 3) khi x tiến đến 3.", ["6", "0", "3", "9"], "Với x khác 3, khử x − 3 được x + 3."], [10, "Cho f(x) = 2x + a khi x < 1 và f(x) = x² + 3 khi x ≥ 1. Để f liên tục tại 1 thì a bằng bao nhiêu?", ["2", "1", "3", "4"], "Giới hạn trái là 2 + a, còn f(1) = 4. Cho hai giá trị bằng nhau."], [11, "Giải log₃(x + 2) = 2.", ["7", "9", "4", "1"], "Từ x + 2 = 3² suy ra x = 7, thỏa điều kiện."], [12, "Hệ số góc của tiếp tuyến với y = x³ tại x = −1 bằng bao nhiêu?", ["3", "−3", "−1", "1"], "Đạo hàm là 3x². Thay x = −1 được 3."], [12, "Với f(x) = sin(2x), giá trị f′(0) bằng bao nhiêu?", ["2", "0", "1", "−2"], "Quy tắc hàm hợp cho f′(x) = 2cos(2x)."], [13, "Trong hình chóp S.ABCD có đáy ABCD là hình bình hành. Đường thẳng BC song song với đường thẳng nào?", ["AD", "AB", "SD", "AC"], "Hai cạnh đối của hình bình hành song song."], [14, "Hình lập phương cạnh 3. Khoảng cách giữa hai mặt đối diện là bao nhiêu?", ["3", "3√2", "9", "3√3"], "Cạnh bên nối hai mặt đối diện và vuông góc với hai mặt đó."], [15, "Tung một đồng xu cân đối và gieo một xúc xắc cân đối độc lập. Xác suất đồng xu ra ngửa và xúc xắc ra mặt 6 bằng bao nhiêu?", ["1/12", "1/6", "1/3", "2/3"], "Nhân hai xác suất độc lập 1/2 và 1/6."], [15, "Cho P(A) = 0,4, P(B) = 0,3 và P(A ∩ B) = 0,1. Tính P(A ∪ B).", ["0,6", "0,7", "0,8", "0,12"], "Cộng hai xác suất rồi trừ phần giao: 0,4 + 0,3 − 0,1 = 0,6."]].map(([topic,prompt,options,solution],i)=>({
  ...mc(topic,prompt,options,solution,i),id:'v8-'+i
}));
const shortPractice=[[16, "Hàm số f(x) = (x − 3)² − 4 đạt giá trị nhỏ nhất tại hoành độ nào?", 3.0, "Bình phương (x − 3)² nhỏ nhất bằng 0 khi x = 3."], [16, "Tìm giá trị lớn nhất của f(x) = x³ − 6x² + 9x + 4 trên [0, 5].", 24.0, "f′(x) = 3(x − 1)(x − 3). So sánh f(0) = 4, f(1) = 8, f(3) = 4 và f(5) = 24."], [16, "Một mảnh vườn hình chữ nhật dựa tường, chỉ cần rào ba cạnh bằng 24 m lưới. Tính diện tích lớn nhất theo mét vuông.", 72.0, "Nếu mỗi cạnh vuông góc tường dài x thì cạnh còn lại dài 24 − 2x. Diện tích bằng 72 − 2(x − 6)²."], [17, "Tốc độ cấp nước là q(t) = 3t + 2 lít/phút. Trong bốn phút đầu, bồn nhận bao nhiêu lít?", 32.0, "Tích phân của q trên [0, 4] bằng (3/2) × 16 + 2 × 4 = 32."], [17, "Tính diện tích miền giới hạn bởi y = 3 − x, trục Ox và trục Oy.", 4.5, "Miền là tam giác vuông có hai cạnh góc vuông dài 3. Diện tích là 3 × 3/2 = 4,5."], [17, "Một vật có vận tốc v(t) = 2t − 4 (m/s) trên [0, 5]. Tính quãng đường theo mét.", 13.0, "Vật đổi chiều ở t = 2. Nguyên hàm v là t² − 4t. Quãng đường hai chặng lần lượt 4 m và 9 m."], [18, "Tìm tích vô hướng của u = (2, −1, 3) và v = (1, 4, 3).", 7.0, "Nhân theo tọa độ rồi cộng: 2 − 4 + 9 = 7."], [18, "Cho A(1, 2, 0), B(3, 1, 4). Tìm bình phương độ dài đoạn AB.", 21.0, "Hiệu tọa độ là (2, −1, 4). Bình phương độ dài là 4 + 1 + 16 = 21."], [18, "Hai vectơ (a, 1, 2) và (3, 2, −4) vuông góc. Tính a.", 2.0, "Tích vô hướng bằng 3a + 2 − 8 = 0 nên a = 2."], [19, "Tính khoảng cách từ A(3, 1, 4) đến mặt phẳng 2x + 2y + z = 0.", 4.0, "Khoảng cách bằng trị tuyệt đối của 6 + 2 + 4 chia cho 3, được 4."], [19, "Tính bình phương bán kính mặt cầu có phương trình x² + y² + z² − 2x + 4y − 6z = 0.", 14.0, "Hoàn thành bình phương cho (x − 1)² + (y + 2)² + (z − 3)² = 1 + 4 + 9 = 14."], [19, "Đường thẳng có x = 1 + 2t, y = t, z = 2 + t. Tìm hoành độ giao điểm với mặt phẳng z = 5.", 7.0, "Từ z = 5 suy ra t = 3, thay vào x = 1 + 2t được 7."], [20, "Hai nhóm [0, 6) và [6, 12) có tần số bằng nhau. Tính độ lệch chuẩn ghép nhóm.", 3.0, "Hai đại diện là 3 và 9, trung bình bằng 6. Mỗi bình phương độ lệch là 9, nên độ lệch chuẩn là 3."], [20, "Mẫu ghép nhóm gồm [0, 8), [8, 16), [16, 24) với tần số 2, 4, 2. Tính trung vị ghép nhóm.", 12.0, "Vị trí n/2 = 4 thuộc lớp [8, 16). Nội suy: 8 + ((4 − 2)/4) × 8 = 12."], [20, "Mẫu ghép nhóm có tứ phân vị Q₁ = 30 và Q₃ = 50. Tính khoảng tứ phân vị.", 20.0, "IQR = Q₃ − Q₁ = 20."], [21, "Trong 25 lượt mượn truyện có 10 lượt của lớp 12. Chọn ngẫu nhiên một lượt mượn truyện. Xác suất thuộc lớp 12 bằng bao nhiêu phần trăm?", 40.0, "Xét nhóm 25 lượt mượn truyện. Phần trăm là 10/25 × 100 = 40."], [21, "Hai nhóm A và B lần lượt chiếm 75% và 25% sản lượng. Tỉ lệ lỗi lần lượt là 4% và 16%. Chọn ngẫu nhiên một sản phẩm. Xác suất bị lỗi bằng bao nhiêu phần trăm?", 7.0, "Xác suất toàn phần bằng 0,75 × 0,04 + 0,25 × 0,16 = 0,07, tức 7%."], [21, "Máy A làm 60% sản phẩm và có tỉ lệ lỗi 1%. Máy B làm 40% sản phẩm và có tỉ lệ lỗi 4,5%. Biết sản phẩm bị lỗi, xác suất sản phẩm do máy B làm bằng bao nhiêu phần trăm?", 75.0, "Xác suất vừa lỗi vừa từ B là 0,40 × 0,045 = 0,018. Chia cho xác suất lỗi 0,006 + 0,018 = 0,024 được 0,75."]].map(([topic,prompt,answer,solution],i)=>({
  ...short(topic,prompt,answer,solution),id:'v9-'+i
}));
const v10Practice=[[0, "Cho A = {0, 1, 2, 3} và B = {2, 3, 4}. Số phần tử của A ∩ B là bao nhiêu?", ["2", "1", "3", "4"], "Các phần tử chung là 2 và 3."], [1, "Điểm nào thuộc miền nghiệm x + y ≤ 5 và 2x − y ≥ 1?", ["2, 1", "1, 1", "2, 3", "0, 0"], "Tại (2, 1), tổng bằng 3 và 2x − y bằng 3."], [2, "Nghiệm của phương trình x² − 7x + 12 = 0 là gì?", ["3 và 4", "−3 và −4", "2 và 6", "−2 và −6"], "(x − 3)(x − 4) = 0."], [3, "Tam giác có cạnh kề góc A dài 5 và 7, góc A = 60°. Diện tích bằng bao nhiêu?", ["35√3/4", "35/2", "35√2/4", "35√3/2"], "S = ½ × 5 × 7 × sin 60°."], [4, "Khoảng cách giữa A(1, 2) và B(4, 6) bằng bao nhiêu?", ["5", "7", "25", "√7"], "AB = √(3² + 4²) = 5."], [5, "Hypebol x²/16 − y²/9 = 1 có độ dài trục thực bằng bao nhiêu?", ["8", "4", "6", "16"], "a² = 16 nên a = 4 và trục thực dài 2a."], [6, "Có 5 học sinh xếp thành một hàng. Số cách xếp là bao nhiêu?", ["120", "25", "60", "20"], "Số hoán vị là 5! = 120."], [7, "Tìm số trung bình của mẫu 3, 5, 7, 9.", ["6", "5", "7", "24"], "Tổng 24 chia cho 4."], [8, "Trong [0, 2π), nghiệm của sin x = 0 là gì?", ["0 và π", "π", "0 và 2π", "π/2 và 3π/2"], "Khoảng [0, 2π) không chứa 2π; các nghiệm là 0 và π."], [9, "Cấp số cộng có u₁ = 4 và d = −2. Tìm u₅.", ["−4", "−2", "12", "4"], "u₅ = 4 + 4(−2) = −4."], [10, "Tính giới hạn của (x² − 4)/(x − 2) khi x tiến đến 2.", ["4", "2", "0", "Không tồn tại"], "Rút gọn thành x + 2 khi x khác 2."], [11, "Tập xác định của log₅(2x − 6) là gì?", ["x > 3", "x ≥ 3", "x > 0", "x < 3"], "Điều kiện 2x − 6 > 0."], [12, "Đạo hàm của f(x) = 5x⁴ là gì?", ["20x³", "5x³", "20x⁴", "4x⁵"], "Dùng quy tắc lũy thừa."], [13, "Hai đường thẳng cùng phương với một đường thẳng thứ ba có thể có quan hệ nào với nhau?", ["Song song với nhau hoặc trùng nhau", "Luôn vuông góc", "Luôn cắt nhau", "Luôn chéo nhau"], "Trong một mặt phẳng, hai đường cùng phương có thể song song hoặc trùng nhau."], [14, "Hình chóp có cạnh bên SA vuông góc với đáy và SA = 7. Khoảng cách từ S đến đáy là bao nhiêu?", ["7", "14", "√7", "49"], "SA là đoạn vuông góc từ S đến đáy."], [15, "Hai biến cố độc lập có xác suất 0,2 và 0,4. Xác suất giao bằng bao nhiêu?", ["0,08", "0,6", "0,2", "0,4"], "Nhân xác suất hai biến cố."], [15, "Cho P(A) = 0,7, P(B) = 0,5 và P(A ∩ B) = 0,3. Tính P(A ∪ B).", ["0,9", "1,2", "0,35", "0,8"], "P(A ∪ B) = 0,7 + 0,5 − 0,3."], [16, "Giá trị nhỏ nhất của f(x) = (x − 2)² + 3 trên R là bao nhiêu?", ["3", "2", "5", "0"], "Bình phương nhỏ nhất bằng 0."], [17, "Tính tích phân của 3x² từ 0 đến 2.", ["8", "4", "12", "6"], "Nguyên hàm là x³, lấy 2³ − 0."], [18, "Độ dài vectơ (2, −1, 2) bằng bao nhiêu?", ["3", "5", "√5", "9"], "Độ dài là √(4 + 1 + 4) = 3."], [19, "Một vectơ pháp tuyến của mặt phẳng 3x − y + 2z = 5 là gì?", ["3, −1, 2", "3, 1, 2", "3, −1, 5", "1, 2, 3"], "Lấy các hệ số của x, y, z."], [20, "Phương sai của mẫu ghép nhóm bằng 25. Độ lệch chuẩn bằng bao nhiêu?", ["5", "25", "√5", "10"], "Độ lệch chuẩn là căn bậc hai của phương sai."], [21, "Nếu P(A ∩ B) = 0,12 và P(B) = 0,4 thì P(A ∣ B) bằng bao nhiêu?", ["0,3", "0,48", "0,52", "0,12"], "Chia xác suất giao cho xác suất điều kiện."], [21, "Một bệnh gặp ở 10% dân số. Xét nghiệm dương tính ở 90% người mắc bệnh và 10% người không mắc. Biết kết quả dương tính, xác suất người đó mắc bệnh là bao nhiêu?", ["50%", "10%", "90%", "81%"], "Theo Bayes: 0,9×0,1 / (0,9×0,1 + 0,1×0,9) = 0,5."]].map(([topic,prompt,options,solution],i)=>({
  ...mc(topic,prompt,options,solution,i+topic),id:'v10-'+i
}));
const v11Practice=[[0, "Cho A = {1, 2, 3, 4} và B = {2, 3, 5}. Số phần tử của A ∩ B là bao nhiêu?", ["2", "1", "3", "4"], "Các phần tử chung là 2 và 3."], [1, "Điểm nào thỏa đồng thời x + y ≤ 6 và x − y ≥ 2?", ["4, 2", "3, 3", "5, 2", "2, 2"], "Tại (4, 2), tổng bằng 6 và hiệu bằng 2."], [2, "Nghiệm của phương trình x² + 2x − 8 = 0 là gì?", ["−4 và 2", "−2 và 4", "−8 và 1", "−4 và −2"], "Phân tích thành (x + 4)(x − 2) = 0."], [3, "Tam giác có hai cạnh kề góc A lần lượt dài 10 và 6, góc A = 30°. Diện tích bằng bao nhiêu?", ["15", "30", "15√3", "5"], "S = ½ × 10 × 6 × sin 30° = 15."], [4, "Khoảng cách giữa A(−1, 2) và B(2, 6) bằng bao nhiêu?", ["5", "7", "25", "√7"], "AB = √(3² + 4²) = 5."], [5, "Elip x²/36 + y²/20 = 1 có độ dài trục lớn bằng bao nhiêu?", ["12", "6", "10", "36"], "Bán trục lớn a = 6 nên trục lớn dài 2a = 12."], [6, "Chọn 3 học sinh từ 8 học sinh để lập đội. Có bao nhiêu cách chọn?", ["56", "24", "336", "48"], "C(8, 3) = 8 × 7 × 6 / 3! = 56."], [7, "Trung vị của mẫu 2, 4, 7, 9, 12 là bao nhiêu?", ["7", "4", "9", "6"], "Mẫu đã sắp xếp và có 5 số; số ở giữa là 7."], [8, "Nghiệm của sin x = √3/2 trên [0, 2π) là gì?", ["π/3 và 2π/3", "π/3 và 5π/3", "π/6 và 5π/6", "2π/3 và 4π/3"], "Sin dương ở góc phần tư I và II, góc tham chiếu π/3."], [9, "Cấp số cộng có u₁ = 7 và công sai d = 3. Tìm u₆.", ["22", "25", "18", "21"], "u₆ = 7 + 5 × 3 = 22."], [10, "Tính giới hạn của (x² − 1)/(x − 1) khi x tiến đến 1.", ["2", "1", "0", "Không tồn tại"], "Rút gọn thành x + 1 khi x khác 1."], [11, "Nghiệm của phương trình log₂(3x − 1) = 3 là bao nhiêu?", ["3", "1", "5/3", "7/3"], "3x − 1 = 8 nên x = 3, thỏa điều kiện xác định."], [12, "Đạo hàm của f(x) = 2x³ − 5x là gì?", ["6x² − 5", "6x² + 5", "2x² − 5", "6x³ − 5"], "Lấy đạo hàm từng hạng tử."], [13, "Trong hình hộp ABCD.A′B′C′D′, đường thẳng AB song song với đường thẳng nào?", ["A′B′", "AA′", "AC", "BD"], "Các cạnh tương ứng của hai đáy song song."], [14, "Hình chóp S.ABCD có SA vuông góc với đáy và SA = 6. Khoảng cách từ S đến đáy bằng bao nhiêu?", ["6", "3", "12", "√6"], "SA là đoạn vuông góc từ S đến mặt phẳng đáy."], [15, "Hai biến cố độc lập có xác suất lần lượt 0,3 và 0,4. Xác suất giao bằng bao nhiêu?", ["0,12", "0,7", "0,1", "0,4"], "Nhân xác suất: 0,3 × 0,4 = 0,12."], [16, "Với f(x) = x² − 6x, khoảng nghịch biến lớn nhất là khoảng nào?", ["(−∞, 3)", "(3, +∞)", "(−∞, +∞)", "(0, 3)"], "f′(x) = 2x − 6 âm khi x < 3."], [17, "Tính tích phân của 4x + 2 trên đoạn [0, 1].", ["4", "3", "2", "5"], "Nguyên hàm là 2x² + 2x; giá trị tại 1 là 4."], [18, "Độ dài vectơ (2, 2, 1) bằng bao nhiêu?", ["3", "5", "√5", "9"], "Độ dài là √(4 + 4 + 1) = 3."], [19, "Một vectơ pháp tuyến của mặt phẳng 2x − 3y + z = 1 là gì?", ["(2, −3, 1)", "(2, 3, 1)", "(2, −3, 0)", "(1, 2, −3)"], "Các hệ số của x, y, z lập thành một vectơ pháp tuyến."], [20, "Hai lớp ghép nhóm có trung điểm 2 và 6 với tần số bằng nhau. Phương sai ghép nhóm bằng bao nhiêu?", ["4", "2", "8", "16"], "Trung bình bằng 4; hai bình phương độ lệch đều bằng 4."], [21, "Một bệnh gặp ở 20% dân số. Xét nghiệm dương tính ở 80% người mắc bệnh và 10% người không mắc. Biết kết quả dương tính, xác suất người đó mắc bệnh là bao nhiêu?", ["2/3", "1/2", "4/5", "1/3"], "Bayes: (0,8×0,2)/(0,8×0,2 + 0,1×0,8) = 2/3."], [12, "Tiếp tuyến của y = x² − 4x tại x = 3 có hệ số góc bằng bao nhiêu?", ["2", "6", "−2", "5"], "y′ = 2x − 4; tại x = 3 được 2."], [21, "Nhà máy A làm 30% sản phẩm, tỉ lệ lỗi 2%; nhà máy B làm 70%, tỉ lệ lỗi 1%. Biết sản phẩm lỗi, xác suất do A làm là bao nhiêu?", ["6/13", "3/10", "2/13", "7/13"], "Bayes: (0,3×0,02)/(0,3×0,02 + 0,7×0,01) = 0,006/0,013 = 6/13."]].map(([topic,prompt,options,solution],i)=>({
  ...mc(topic,prompt,options,solution,i+topic),id:'v11-'+i
}));
const basePractice=topics.map(t=>{
  const variants= t.id<16
    ? Array.from({length:6},(_,i)=>mc(t.id,...extra[t.id](i+3),i+t.id))
    : [];
  return [
    ...t.questions.map(q=>({...q,topic:t.id,type:'mc'})),
    ...variants,
    ...newPractice.filter(q=>q.topic===t.id),
    ...shortPractice.filter(q=>q.topic===t.id),
    ...v10Practice.filter(q=>q.topic===t.id),
    ...v11Practice.filter(q=>q.topic===t.id),
    ...archivedElevenQuestions.filter(q=>q.topic===t.id)
  ].map((q,i)=>({...q,id:q.id??`t${t.id}-${i}`}));
});
const targets={'10':800,'11':800,'12':1400};

const cases15=[[16, "Chi phí sản xuất x sản phẩm là C(x)=x²+20x+100. Giá bán mỗi sản phẩm là 80. Tính sản lượng đem lại lợi nhuận lớn nhất.", 30, "Doanh thu là 80x. Lợi nhuận bằng −x²+60x−100=800−(x−30)². Giá trị lớn nhất đạt tại x=30."], [17, "Vận tốc v(t)=t²−4 (m/s) với 0 ≤ t ≤ 3. Tính ba lần tổng quãng đường.", 29, "Vận tốc đổi dấu tại 2. Nguyên hàm F=t³/3−4t. Quãng đường bằng F(0)−F(2)+F(3)−F(2)=29/3 m."], [19, "Mặt cầu có đường kính AB với A(−1,2,0), B(3,4,4). Tính bình phương bán kính.", 9, "Vectơ AB=(4,2,4) có bình phương độ dài 36. Bình phương bán kính bằng một phần tư giá trị này."], [21, "A và B sản xuất lần lượt 25% và 75% sản lượng. Tỉ lệ lỗi tương ứng là 6% và 2%. Trong số sản phẩm lỗi, bao nhiêu phần trăm do A sản xuất?", 50, "Phần hàng do A sản xuất và bị lỗi là 0,25×0,06=0,015. Phần tương ứng của B cũng là 0,015. Theo Bayes, lấy 0,015 chia 0,03."], [20, "Ba nhóm có trung điểm 5, 10, 15 với tần số 2, 1, 2. Tính phương sai ghép nhóm.", 20, "Trung bình bằng 10. Tổng bình phương độ lệch có trọng số là 2×25+1×0+2×25=100. Chia cho 5."], [18, "Tìm a để hai vectơ u=(a,2,1) và v=(2,−3,4) vuông góc.", 1, "Tích vô hướng bằng 2a−6+4. Cho biểu thức bằng 0 và giải a=1."], [16, "Một bể không nắp có đáy vuông cạnh x và thể tích 32 m³. Tìm x để diện tích vật liệu nhỏ nhất.", 4, "Chiều cao bằng 32/x². Diện tích S=x²+128/x. Đạo hàm 2x−128/x² đổi từ âm sang dương tại x³=64."], [17, "Hai đường y=x² và y=2x cắt nhau tại hai điểm. Tính ba lần diện tích miền kín giữa chúng.", 4, "Giao điểm có hoành độ 0 và 2. Trên đoạn này 2x≥x². Lấy tích phân của 2x−x² được 4/3 rồi nhân 3."], [19, "Đường thẳng x=1+t, y=2−t, z=3+2t cắt mặt phẳng x+y+z=10. Tính tung độ giao điểm.", 0, "Thế tọa độ vào phương trình mặt phẳng được 6+2t=10, suy ra t=2 và y=0."], [21, "Có 3 bi đỏ và 2 bi xanh. Rút hai bi không hoàn lại. Biết đã rút được ít nhất một bi đỏ, xác suất hai bi đều đỏ bằng bao nhiêu phần trăm? Làm tròn đến phần trăm nguyên.", 33, "Có 10 cặp đồng khả năng. Loại một cặp toàn xanh, còn 9 cặp. Trong đó có 3 cặp toàn đỏ, cho 1/3 ≈ 33%."], [20, "Một mẫu ghép nhóm có tứ phân vị Q₁=12 và Q₃=20. Theo quy tắc 1,5 lần khoảng tứ phân vị, tìm ngưỡng trên để nhận diện giá trị ngoại lệ.", 32, "Khoảng tứ phân vị là 20−12=8. Ngưỡng trên là 20+1,5×8=32."], [18, "Cho A(1,0,2), B(3,2,0), C(2,1,4). Tìm tung độ D để ABCD theo thứ tự là hình bình hành.", -1, "Trong hình bình hành, A+C=B+D. Tung độ D bằng 0+1−2=−1."], [16, "Tìm số điểm cực trị của hàm số f(x)=x⁴−4x².", 3, "Đạo hàm là 4x(x²−2), có ba nghiệm phân biệt. Đạo hàm đổi dấu tại cả ba nghiệm."], [17, "Lưu lượng nước q(t)=3t²−2t+4 lít/phút. Tính thể tích bơm từ phút thứ 1 đến phút thứ 3.", 26, "Nguyên hàm là t³−t²+4t. Giá trị ở 3 bằng 30 và ở 1 bằng 4. Lấy hiệu được 26 lít."], [19, "Tìm khoảng cách từ mặt phẳng 2x−2y+z=3 đến mặt phẳng 2x−2y+z=15.", 4, "Hai mặt phẳng song song có cùng vectơ pháp tuyến dài 3. Khoảng cách bằng |15−3|/3=4."], [21, "Một túi có 5 bi đỏ và 5 bi xanh. Rút hai bi có hoàn lại. Biết viên đầu đỏ, xác suất hai viên cùng màu bằng bao nhiêu phần trăm?", 50, "Sau khi biết viên đầu đỏ, hai viên cùng màu khi viên thứ hai đỏ. Vì có hoàn lại, xác suất vẫn bằng 5/10."], [20, "Một mẫu ghép nhóm có trung bình 12 và phương sai 4. Nếu nhân mọi trung điểm với 3 và giữ tần số, độ lệch chuẩn mới là bao nhiêu?", 6, "Phương sai nhân 3², nên độ lệch chuẩn nhân 3. Độ lệch chuẩn mới là 3√4=6."], [18, "Cho A(2,−1,4), B(0,3,2). Gọi M là trung điểm AB. Tính tích vô hướng OM·AB với O là gốc tọa độ.", -4, "OM=(1,1,3), AB=(−2,4,−2). Tích vô hướng bằng −2+4−6=−4."], [16, "Tính số đường tiệm cận của đồ thị y=(x²−1)/(x²−3x+2).", 2, "Rút gọn thành (x+1)/(x−2) với x khác 1 và 2. Tại 1 có giới hạn hữu hạn. Tiệm cận đứng x=2 và ngang y=1."], [17, "Quay miền dưới y=2x trên đoạn [0,3], phía trên trục Ox, quanh Ox. Tính thể tích chia cho π.", 36, "Theo phương pháp đĩa, V/π là tích phân của (2x)² trên [0,3], bằng 4×27/3=36."]];
const curated15=cases15.map(([topic,prompt,answer,why],i)=>{
  const authored=exams[4+i%8];
  const transfer=exams[100+i];
  const variation=exams[126+i];
  const paper=[
    ...authored.slice(0,8),
    ...transfer.slice(8,12),
    ...authored.slice(12,14),
    ...variation.slice(14,16),
    ...authored.slice(16,19),
    ...transfer.slice(19,21),
    short(topic,prompt,answer,why)
  ];
  return paper.map((q,j)=>({...q,id:'e'+(201+i)+'-'+j,
    level:j<8?'Cơ bản':j<16?'Thông hiểu':'Vận dụng'}));
});
exams.push(...curated15);

const examQuestions=exams.flat();
const examIds=new Set(examQuestions.map(q=>q.id));
const practiceBank=topics.map(t=>{
  const ids=topics.filter(topic=>topic.grade===t.grade).map(topic=>topic.id);
  const baseCount=ids.reduce((sum,id)=>sum+basePractice[id].length,0);
  const remaining=targets[t.grade]-baseCount;
  const count=Math.floor(remaining/ids.length)+Number(ids.indexOf(t.id)<remaining%ids.length);
  return [...basePractice[t.id],...buildPractice(t.id,count)];
});
const targets13={'10':3000,'11':3000,'12':4000};
const finalPractice=topics.map(t=>{
  const list=topics.filter(topic=>topic.grade===t.grade);
  const remaining=targets13[t.grade]-targets[t.grade];
  const count=Math.floor(remaining/list.length)+Number(list.indexOf(t)<remaining%list.length);
  const added=Array.from({length:count},(_,i)=>{
    const n=300+i;
    const q=i%4===0?mc(t.id,...(extra[t.id]??seniorTemplates[t.id-16])(n),i+t.id):make13(t.id,n,i%4===2);
    return {...q,id:'v13-'+t.id+'-'+i};
  });
  return [...practiceBank[t.id],...added];
});
const targets14={'10':6000,'11':6000,'12':8000};
const practice14=topics.map(t=>{
  const peers=topics.filter(topic=>topic.grade===t.grade);
  const extraCount=targets14[t.grade]-targets13[t.grade];
  const count=Math.floor(extraCount/peers.length)+Number(peers.indexOf(t)<extraCount%peers.length);
  return [...finalPractice[t.id],...Array.from({length:count},(_,i)=>({
    ...question14(t.id,160+i,i%3===1),id:'v14-'+t.id+'-'+i
  }))];
});
const v18Forms = [
  (n,m,k)=>({name:"Đếm phần tử bằng nguyên lý bao hàm",prompt:`Một trung tâm có ${n} học viên học tiếng Anh, ${m} học viên học tiếng Pháp, ${k} bạn học cả hai. Có bao nhiêu bạn học ít nhất một ngoại ngữ?`,answer:n+m-k,why:"Cộng hai số lượng rồi trừ phần giao."}),
  (n,m,k)=>({name:"Tối ưu miền nghiệm",prompt:`Với x,y ≥ 0 và x + y ≤ ${n}, tìm giá trị lớn nhất của ${m}x + y.`,answer:n*m,why:"Vì m > 1, giá trị lớn nhất đạt tại (n,0)."}),
  (n,m,k)=>({name:"Viète",prompt:`Hai nghiệm của x² − ${m}x + ${n} = 0 có tổng bình phương bằng bao nhiêu?`,answer:m*m-2*n,why:"Dùng x₁²+x₂²=(x₁+x₂)²−2x₁x₂."}),
  (n,m,k)=>({name:"Định lý sin",prompt:`Tam giác có góc A = 30°, cạnh đối diện A dài ${n}. Tính bán kính đường tròn ngoại tiếp.`,answer:n,why:"Theo định lý sin, R=a/(2 sin A)=a."}),
  (n,m,k)=>({name:"Trung điểm",prompt:`Cho A(0, ${n}) và B(${m}, ${n}). Tính tung độ trung điểm AB.`,answer:n,why:"Tung độ trung điểm bằng trung bình hai tung độ."}),
  (n,m,k)=>({name:"Parabol chính tắc",prompt:`Parabol y² = ${m}x có tiêu điểm F. Tính hoành độ F.`,answer:m/4,why:"Với y²=4ax, tiêu điểm là (a,0)."}),
  (n,m,k)=>({name:"Quy tắc nhân",prompt:`Có ${n} áo và ${m} quần khác nhau. Có bao nhiêu cách chọn một áo và một quần?`,answer:n*m,why:"Áp dụng quy tắc nhân."}),
  (n,m,k)=>({name:"Khôi phục số liệu",prompt:`Ba số có trung bình ${m}, hai số đầu là ${n} và ${k}. Tìm số thứ ba.`,answer:3*m-n-k,why:"Tổng ba số bằng ba lần trung bình."}),
  (n,m,k)=>({name:"Đếm nghiệm lượng giác",prompt:`Phương trình sin(${n}x)=0 có bao nhiêu nghiệm trong [0, 2π)?`,answer:2*n,why:"Đặt t=nx; các nghiệm t=kπ với 0≤k<2n."}),
  (n,m,k)=>({name:"Tổng cấp số cộng",prompt:`Tính tổng ${n} số hạng đầu của cấp số cộng có u₁=1, công sai 2.`,answer:n*n,why:"Sₙ=n(1+2n−1)/2=n²."}),
  (n,m,k)=>({name:"Liên tục từng đoạn",prompt:`Cho f(x)=x²+${n} khi x≠${k}, f(${k})=a. Tìm a để f liên tục tại ${k}.`,answer:k*k+n,why:"Giá trị tại điểm phải bằng giới hạn của đa thức."}),
  (n,m,k)=>({name:"Phương trình mũ",prompt:`Tìm x thỏa 2^(x+${n}) = 2^${m}.`,answer:m-n,why:"Hai lũy thừa cùng cơ số 2 bằng nhau khi số mũ bằng nhau."}),
  (n,m,k)=>({name:"Đạo hàm hàm hợp",prompt:`Tính đạo hàm của f(x)=(x+${n})² tại x=${k}.`,answer:2*(k+n),why:"Dùng quy tắc hàm hợp: f′(x)=2(x+n)."}),
  (n,m,k)=>({name:"Đường trung bình không gian",prompt:`Trong tứ diện ABCD, M,N là trung điểm AB, AC. Biết BC=${m}. Tính MN.`,answer:m/2,why:"Trong tam giác ABC, MN là đường trung bình."}),
  (n,m,k)=>({name:"Khoảng cách hai mặt phẳng",prompt:`Hình hộp chữ nhật có chiều cao ${n}, đáy dài ${m}. Tính khoảng cách giữa hai mặt đáy.`,answer:n,why:"Khoảng cách giữa hai đáy song song bằng chiều cao."}),
  (n,m,k)=>({name:"Biến cố đối",prompt:`Hai biến cố độc lập A,B có P(A)=0,2 và P(B)=${k}/10. Tính xác suất cả hai không xảy ra.`,answer:(8*(10-k))/100,why:"Nhân P(A đối)=0,8 với P(B đối)=1−k/10."}),
  (n,m,k)=>({name:"Tối ưu trên đoạn",prompt:`Tìm giá trị nhỏ nhất của f(x)=(x+${n})² trên [0,${m}].`,answer:n*n,why:"Đạo hàm dương trên đoạn nên giá trị nhỏ nhất tại 0."}),
  (n,m,k)=>({name:"Diện tích hình phẳng",prompt:`Tính diện tích giới hạn bởi y=${n}−x, trục Ox và trục Oy.`,answer:n*n/2,why:"Tam giác vuông có hai cạnh góc vuông đều bằng n."}),
  (n,m,k)=>({name:"Tích vô hướng",prompt:`Cho u=(${n},1,0), v=(1,${m},0). Tính u·v.`,answer:n+m,why:"Nhân các tọa độ tương ứng rồi cộng."}),
  (n,m,k)=>({name:"Bán kính mặt cầu",prompt:`Mặt cầu (x−1)²+y²+z²=${m}² có bán kính bằng bao nhiêu?`,answer:m,why:"Bán kính là căn dương của vế phải."}),
  (n,m,k)=>({name:"Phương sai ghép nhóm",prompt:`Hai nhóm có giá trị đại diện 0 và ${m}, tần số bằng nhau. Tính phương sai ghép nhóm.`,answer:m*m/4,why:"Trung bình m/2; hai bình phương độ lệch đều bằng m²/4."}),
  (n,m,k)=>({name:"Xác suất toàn phần",prompt:`Hộp A có ${k}/10 số bi màu đỏ, hộp B có 1/10 số bi màu đỏ. Chọn mỗi hộp với xác suất 1/2 rồi lấy một bi ngẫu nhiên. Tính xác suất lấy bi đỏ.`,answer:(k+1)/20,why:"Lấy trung bình hai xác suất có điều kiện."})
];
const practice18=practice14.map((old,t)=>[...old,...Array.from({length:(t===15||t===21?7:20)},(_,i)=>{
 const n=i+2,m=4*(i+3),k=i%7+1;
 const a=v18Forms[t](n,m,k);
 const answer=Number(a.answer.toFixed(8));
 const explanation=a.why+' Kết quả: '+vi(answer)+'.';
 const q=i%2===0?short(t,a.prompt,answer,explanation):mc(t,a.prompt,[answer,answer+1,answer+2,answer+3],explanation,i+t);
 return {...q,id:'v18-'+t+'-'+i,method:a.name};
})]);
// V23: index immutable question data once, preserve original order.
const examByTopic=topics.map(()=>[]);
for(const q of examQuestions) examByTopic[q.topic].push(q);
const bank=practice18.map((questions,topic)=>[...questions,...examByTopic[topic]]);
const oldCounts=basePractice.map((qs,t)=>qs.filter(q=>!/^e|^v/.test(q.id)).length+examByTopic[t].filter(q=>/^e[1-4]-/.test(q.id)).length);
function rate(topic){return state.rates[topic] ?? ((state.best[topic]??0)/oldCounts[topic]);}
const allBank=bank.flat();
const byQuestion=new Map(allBank.map(q=>[q.id,q]));
const drillIndex=new Map();
for(const q of allBank){for(const g of ['all',topics[q.topic].grade])for(const t of ['all',q.type]){const k=g+'|'+t;if(!drillIndex.has(k))drillIndex.set(k,[]);drillIndex.get(k).push(q);}}
state.saved=Object.fromEntries(Object.entries(state.saved).filter(([id,value])=>value===true && byQuestion.has(id)));
state.flashcards=Object.fromEntries(Object.entries(state.flashcards).filter(([id,value])=>value===true && /^(0|[1-9]\d*)$/.test(id) && Boolean(topics[Number(id)])));
const bankCount=byQuestion.size;
state.history=state.history.filter(row=>row && Number.isInteger(row.number) && exams[row.number-1] && row.answers && typeof row.answers==='object' && Number.isFinite(row.date) && Number.isFinite(row.score));
if(state.draft && (!Number.isInteger(state.draft.number) || !exams[state.draft.number-1] || !Number.isFinite(state.draft.deadline) || !state.draft.answers || typeof state.draft.answers!=='object')) state.draft=null;
if(state.draft && (!Number.isInteger(state.draft.index) || state.draft.index<0 || state.draft.index>=22)) state.draft.index=0;
let view='home', grade='12', session=null, active=0;
let query='';
let statsGrade='all';
let flashGrade='12', flashIndex=0, flashFlipped=false;
let resultFilter='all';
let drillSettings={grade:'all',type:'all',source:'all',size:12};
function drillPool(settings){
  const pool=drillIndex.get(settings.grade+'|'+settings.type)||[];
  if(settings.source==='all') return pool;
  return pool.filter(q=>
    (settings.grade==='all'||topics[q.topic].grade===settings.grade) &&
    (settings.type==='all'||q.type===settings.type) &&
    (settings.source==='new18'&&q.id.startsWith('v18-')||settings.source==='all'||(settings.source==='practice'&&!examIds.has(q.id))||(settings.source==='wrong'&&state.wrong[q.id]===true)||(settings.source==='saved'&&state.saved[q.id]===true))
  );
}
function refreshDrill(){
  const available=drillPool(drillSettings).length, count=Math.min(drillSettings.size,available);
  document.getElementById('drillCount').textContent=available
    ? `Có ${available} câu phù hợp. Lượt luyện lấy ${count} câu.`
    : 'Không có câu phù hợp với bộ lọc hiện tại.';
  document.getElementById('startDrill').disabled=!available;
}
function renderDrill(){
  const field=(id,label,choices)=>`<label>${label}<br><select data-drill-setting="${id}">${choices.map(([value,name])=>`<option value="${value}" ${String(drillSettings[id])===String(value)?'selected':''}>${name}</option>`).join('')}</select></label>`;
  app.innerHTML=`<section class="hero"><h1>Luyện theo dạng câu</h1><p>Tạo một lượt luyện từ nhiều chủ đề và xem lời giải ngay sau khi nộp.</p></section>
  <section class="box"><div class="grid">
    ${field('grade','Khối lớp',[['all','Tất cả'],['10','Lớp 10'],['11','Lớp 11'],['12','Lớp 12']])}
    ${field('type','Dạng câu',[['all','Hỗn hợp'],['mc','Nhiều lựa chọn'],['tf','Đúng/Sai'],['short','Trả lời ngắn']])}
    ${field('source','Nguồn câu hỏi',[['all','Toàn bộ ngân hàng'],['practice','Chỉ câu luyện chuyên đề'],['new18','Bài tập mới V18.0'],['wrong','Chỉ câu trong sổ sai'],['saved','Chỉ câu đã lưu']])}
    ${field('size','Số câu tối đa',[[6,'6 câu'],[12,'12 câu'],[20,'20 câu']])}
  </div><p class="grade-summary" id="drillCount" role="status"></p>
  <button id="startDrill" class="primary" data-action="startDrill">Bắt đầu luyện</button></section>`;
  refreshDrill();
}
function draw(questions,count){
  // Partial Fisher-Yates using sparse swaps: O(k) rather than O(n).
  const n=questions.length,k=Math.max(0,Math.min(n,Math.trunc(count))), swaps=new Map(), result=[];
  for(let i=0;i<k;i++){
    const j=i+Math.floor(Math.random()*(n-i));
    const chosen=swaps.get(j)??j;
    swaps.set(j,swaps.get(i)??i);
    result.push(questions[chosen]);
  }
  return result;
}
function backupFile(){
  const snapshot={format:'toan-thpt-pro',version:1,progress:{best:state.best,rates:state.rates,practiceStats:state.practiceStats,history:state.history,wrong:state.wrong,saved:state.saved,flashcards:state.flashcards}};
  const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='ToanTHPT_TienDo.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function restoreSnapshot(snapshot){
  if(snapshot?.format!=='toan-thpt-pro' || snapshot.version!==1 || !isRecord(snapshot.progress)) throw Error('Định dạng sao lưu không hợp lệ.');
  const {best,rates,practiceStats,history,wrong,saved={},flashcards={}}=snapshot.progress;
  if(!isRecord(best)||!isRecord(rates)||!isRecord(wrong)||!Array.isArray(history)||!isRecord(saved)||!isRecord(flashcards)) throw Error('Bản sao lưu thiếu dữ liệu tiến độ.');
  const restored={best:{},rates:{},practiceStats:{},history:[],wrong:{},saved:{},flashcards:{}};
  for(const [id,value] of Object.entries(best)){
    if(/^original-\d+$/.test(id) && topics[Number(id.slice(9))] && Number.isInteger(value) && value>=0 && value<=2) restored.best[id]=value;
    if(isTopic(id) && Number.isInteger(value) && value>=0 && value<=bank[Number(id)].length) restored.best[id]=value;
  }
  for(const [id,value] of Object.entries(rates)){
    if(isTopic(id) && typeof value==='number' && value>=0 && value<=1) restored.rates[id]=value;
  }
  for(const [id,value] of Object.entries(wrong)){
    if(value===true && byQuestion.has(id)) restored.wrong[id]=true;
  }
  for(const [id,value] of Object.entries(saved)){
    if(value===true && byQuestion.has(id)) restored.saved[id]=true;
  }
  for(const [id,value] of Object.entries(flashcards)){
    if(value===true && isTopic(id)) restored.flashcards[id]=true;
  }
  if(isRecord(practiceStats)){
    for(const [id,row] of Object.entries(practiceStats)){
      if(isTopic(id) && isRecord(row) && Number.isSafeInteger(row.total) && row.total>0 &&
        Number.isSafeInteger(row.correct) && row.correct>=0 && row.correct<=row.total){
        restored.practiceStats[id]={total:row.total,correct:row.correct};
      }
    }
  }
  restored.history=history.slice(0,24).map(row=>{
    if(!isRecord(row)||!Number.isInteger(row.number)||!exams[row.number-1]||
      !Number.isInteger(row.date)||row.date<=0||row.date>8640000000000000||!isRecord(row.answers)) throw Error('Lịch sử thi trong bản sao lưu không hợp lệ.');
    const answers={};
    const questions=exams[row.number-1];
    for(const q of questions){
      const value=row.answers[q.id];
      if(q.type==='mc' && typeof value==='string' && /^[0-3]$/.test(value)) answers[q.id]=value;
      if(q.type==='short' && typeof value==='string') answers[q.id]=value.slice(0,80);
      if(q.type==='tf' && isRecord(value)){
        answers[q.id]={};
        for(let i=0;i<4;i++) if(value[i]==='true'||value[i]==='false') answers[q.id][i]=value[i];
      }
    }
    const score=questions.reduce((sum,q)=>sum+points(q,scoreQuestion(q,answers[q.id])),0);
    return {date:row.date,number:row.number,answers,score:Number(score.toFixed(2))};
  });
  return restored;
}
const isRecord=value=>value!==null && typeof value==='object' && !Array.isArray(value);
const isTopic=id=>/^(0|[1-9]\d*)$/.test(id) && Boolean(topics[Number(id)]);

const part=(q)=>({mc:'Phần I · Nhiều lựa chọn',tf:'Phần II · Đúng/Sai',short:'Phần III · Trả lời ngắn'})[q.type];
const clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function go(next){
  setMenu(false);
  if(next==='result') resultFilter='all';
  view=next;
  document.querySelectorAll('[data-view]').forEach(b=>{
    if(b.dataset.view===next) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  render();
}
function scoreQuestion(q,response){
  if(q.type==='mc') return Number(response===String(q.correct));
  if(q.type==='tf') return q.items.reduce((n,item,i)=>n+Number(response?.[i]===String(item[1])),0);
  const raw=String(response??'').trim().replace('−','-').replace(',','.');
  return Number(/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw) && Number(raw)===q.answer);
}
function full(q){return q.type==='tf'?4:1;}
function points(q,n){return q.type==='tf'?[0,0.1,0.25,0.5,1][n]:n*(q.type==='mc'?0.25:0.5);}
// V19: ma trận thực tế theo dữ liệu, không suy diễn độ khó từ vị trí.
function examMatrix(paper){
 const rows=topics.map(t=>({topic:t,mc:0,tf:0,short:0,score:0}));
 for(const q of paper){const r=rows[q.topic];r[q.type]++;r.score+=points(q,full(q));}
 return rows.filter(r=>r.mc+r.tf+r.short);
}
function matrixHTML(n){
 const paper=exams[n-1], rows=examMatrix(paper);
 const grades=['10','11','12'].map(g=>`Lớp ${g}: ${rows.filter(r=>r.topic.grade===g).reduce((a,r)=>a+r.mc+r.tf+r.short,0)} câu`).join(' · ');
 return `<details class="matrix19"><summary>Ma trận mã đề ${n}</summary><p>${grades}</p><div class="matrix-scroll"><table><thead><tr><th>Chủ đề</th><th>I</th><th>II</th><th>III</th><th>Điểm</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.topic.title)} (L${r.topic.grade})</td><td>${r.mc}</td><td>${r.tf}</td><td>${r.short}</td><td>${vi(r.score)}</td></tr>`).join('')}<tr><th>Tổng</th><th>12</th><th>4</th><th>6</th><th>10</th></tr></tbody></table></div><p class="muted">Mức độ nhận thức: chưa thẩm định. Phần II tính theo câu gồm 4 ý.</p></details>`;
}
function complete(q,response){
  if(q.type==='tf') return q.items.every((_,i)=>response?.[i]!==undefined);
  return String(response??'').trim()!=='';
}
function showCards(){
  const shown=topics.filter(t=>t.grade===grade && clean(t.title+' '+t.group).includes(clean(query.trim())));
  document.getElementById('cards').innerHTML=shown.map(t=>`<article class="card"><span class="tag">${t.group}</span><h3>${t.title}</h3><p class="muted">${bank[t.id].length} câu luyện tập${state.best[t.id]!==undefined?' · Cao nhất '+vi(rate(t.id)*100)+'%':''}</p>${state.best['original-'+t.id]!==undefined?'<small>Điểm bản 1.0: '+state.best['original-'+t.id]+'/2</small>':''}<button data-topic="${t.id}">Mở bài</button></article>`).join('')||'<p>Không tìm thấy chủ đề phù hợp.</p>';
}
function topicStats(){
  const rows=topics.map(t=>{
    const practice=state.practiceStats[t.id];
    return {topic:t,total:practice?.total??0,correct:practice?.correct??0,wrong:0};
  });
  for(const exam of state.history){
    for(const q of exams[exam.number-1]??[]){
      rows[q.topic].total++;
      rows[q.topic].correct+=Number(scoreQuestion(q,exam.answers[q.id])===full(q));
    }
  }
  for(const id of Object.keys(state.wrong)){
    const q=byQuestion.get(id);
    if(q) rows[q.topic].wrong++;
  }
  return rows;
}
function renderStats(){
  const rows=topicStats().filter(row=>statsGrade==='all'||row.topic.grade===statsGrade);
  const total=rows.reduce((sum,row)=>sum+row.total,0), correct=rows.reduce((sum,row)=>sum+row.correct,0);
  const percent=row=>row.total?Math.round(100*row.correct/row.total):null;
  const needsWork=rows.filter(row=>row.wrong>0).sort((a,b)=>b.wrong-a.wrong||a.topic.id-b.topic.id);
  const recommendation=needsWork[0];
  app.innerHTML=`<section class="hero"><h1>Thống kê theo chủ đề</h1><p>Xem phần làm tốt và chọn chủ đề cần luyện lại.</p></section>
  <div class="buttons">${[['all','Tất cả'],['10','Lớp 10'],['11','Lớp 11'],['12','Lớp 12']].map(([id,label])=>`<button data-stats-grade="${id}" aria-pressed="${statsGrade===id}">${label}</button>`).join('')}</div>
  <p class="grade-summary">${total?`Đúng trọn vẹn ${correct}/${total} lượt câu (${Math.round(100*correct/total)}%).`:'Chưa có lượt câu được thống kê ở khối này.'}
  Tính từ lịch sử thi hiện còn và các lượt luyện đã nộp từ v5.0. Câu Đúng/Sai được tính đúng trọn vẹn khi đúng cả bốn ý.</p>
  ${recommendation?`<section class="box"><h2>Gợi ý ôn tiếp</h2><p>${recommendation.topic.title} · ${recommendation.wrong} câu trong sổ sai</p><button class="primary" data-review-topic="${recommendation.topic.id}">Luyện lại chủ đề này</button></section>`:''}
  <div class="grid">${rows.map(row=>`<article class="card"><span class="tag">Lớp ${row.topic.grade}</span><h3>${row.topic.title}</h3>
  <p>${row.total?`Đúng ${row.correct}/${row.total} lượt câu · ${percent(row)}%`:'Chưa có lượt câu'}</p>
  ${row.total?`<progress max="100" value="${percent(row)}" aria-label="Tỉ lệ đúng ${row.topic.title}"></progress>`:''}
  <p class="muted">${row.wrong} câu trong sổ sai</p><button data-topic="${row.topic.id}">Mở bài</button></article>`).join('')}</div>`;
}
function diagnosticQuestions(targetGrade){
  return topics.filter(t=>t.grade===targetGrade).flatMap(t=>{
    const pool=bank[t.id].filter(q=>q.type==='mc');
    const fresh=draw(pool.filter(q=>q.id.startsWith('v11-')),1);
    if(!fresh.length) fresh.push(...draw(pool.filter(q=>q.id.startsWith('v10-')),1));
    if(!fresh.length) fresh.push(...draw(pool.filter(q=>q.id.startsWith('v8-')),1));
    return [...fresh,...draw(pool.filter(q=>!fresh.includes(q)),2-fresh.length)];
  });
}
function renderDiagnostic(){
  app.innerHTML=`<section class="hero"><h1>Kiểm tra đầu vào</h1><p>Kiểm tra các chủ đề hiện có của một khối. Sau khi nộp, app gợi ý bài cần ôn từ những câu chưa đúng.</p></section>
  <div class="grid">${['10','11','12'].map(g=>{
    const size=topics.filter(t=>t.grade===g).length*2;
    return `<article class="card"><h2>Toán ${g}</h2><p>${size} câu nhiều lựa chọn · 2 câu mỗi chủ đề</p><button class="primary" data-diagnostic-grade="${g}">Bắt đầu lớp ${g}</button></article>`;
  }).join('')}</div>`;
}
function diagnosticSummary(questions,answers){
  const groups=new Map(), review=new Set();
  for(const q of questions){
    const t=topics[q.topic], ok=scoreQuestion(q,answers[q.id])===full(q);
    if(!groups.has(t.group)) groups.set(t.group,{correct:0,total:0});
    const counts=groups.get(t.group);
    counts.total++;
    counts.correct+=Number(ok);
    if(!ok) review.add(t.id);
  }
  return `<section class="box"><h2>Kết quả theo mạch kiến thức</h2>
    <ul>${[...groups].map(([label,row])=>`<li>${label}: ${row.correct}/${row.total} câu đúng</li>`).join('')}</ul>
    ${review.size?`<h3>Chủ đề cần ôn lại</h3><div class="buttons">${[...review].map(id=>`<button data-topic="${id}">${topics[id].title}</button>`).join('')}</div>`:'<p>Đã trả lời đúng cả lượt kiểm tra.</p>'}</section>`;
}
function renderFlashcards(){
  const list=topics.filter(t=>t.grade===flashGrade);
  flashIndex=Math.max(0,Math.min(flashIndex,list.length-1));
  const topic=list[flashIndex];
  const mastered=list.filter(t=>state.flashcards[t.id]===true).length;
  app.innerHTML=`<section class="hero"><p>Học nhanh · 22 chủ đề</p><h1>Thẻ ghi nhớ</h1><p>Che phần trả lời, tự nhắc lại kiến thức rồi lật thẻ để xem công thức và ví dụ.</p><div class="stats"><span>${mastered}/${list.length} thẻ lớp ${flashGrade} đã nhớ</span><span>${Object.keys(state.flashcards).length}/22 thẻ toàn bộ</span></div></section>
  <div class="buttons">${['10','11','12'].map(g=>`<button data-flash-grade="${g}" aria-pressed="${g===flashGrade}">Lớp ${g}</button>`).join('')}</div>
  <section class="box" aria-live="polite"><span class="tag">Lớp ${topic.grade} · ${esc(topic.group)}</span><h2>${esc(topic.title)}</h2>
  ${flashFlipped?`<h3>Ý chính cần nhớ</h3><p>${esc(topic.theory)}</p><h3>Ví dụ</h3><p>${esc(topic.example)}</p>`:'<p>Hãy tự nêu định nghĩa, công thức hoặc cách giải của chủ đề này trước khi lật thẻ.</p>'}
  <div class="buttons" style="margin-top:16px"><button class="primary" data-flash-action="flip">${flashFlipped?'Ẩn phần trả lời':'Lật thẻ xem kiến thức'}</button>${flashFlipped?`<button data-flash-action="remember" data-flash-topic="${topic.id}" aria-pressed="${state.flashcards[topic.id]===true}">${state.flashcards[topic.id]===true?'✓ Đã nhớ':'Đã nhớ'}</button><button data-flash-action="review" data-flash-topic="${topic.id}">Cần ôn lại</button>`:''}</div></section>
  <p class="grade-summary">Thẻ ${flashIndex+1}/${list.length} · ${state.flashcards[topic.id]===true?'Đã đánh dấu đã nhớ':'Chưa đánh dấu đã nhớ'}</p><progress max="${list.length}" value="${mastered}" aria-label="Số thẻ đã nhớ"></progress>
  <div class="buttons"><button data-flash-action="previous" ${flashIndex===0?'disabled':''}>Thẻ trước</button><button data-flash-action="next" ${flashIndex===list.length-1?'disabled':''}>Thẻ tiếp</button><button data-flash-action="shuffle">Chọn ngẫu nhiên</button></div>`;
}
const lesson17 = [["Mệnh đề và lượng từ", "Phủ định ∀ thành ∃ và ngược lại; phủ định cả tính chất.", "Phủ định của ∀x∈R, x≥0 là ∃x∈R, x<0.", "Không chỉ đổi lượng từ mà quên phủ định tính chất."], ["Miền nghiệm và tối ưu", "Thử điểm ngoài đường biên; với miền đa giác hữu hạn, xét giá trị biểu thức tuyến tính tại các đỉnh.", "Miền x,y≥0, x+y≤3 có các đỉnh (0,0),(3,0),(0,3); max 2x+y=6.", "Dấu bất đẳng thức nghiêm không lấy đường biên."], ["Đỉnh và dấu tam thức", "Δ=b²−4ac; trục x=−b/(2a); nếu có hai nghiệm phân biệt, tam thức trái dấu a giữa hai nghiệm.", "x²−5x+6=(x−2)(x−3) âm khi 2<x<3.", "Phân biệt hoành độ đỉnh và giá trị cực trị."], ["Định lý sin, cosin", "a²=b²+c²−2bc cos A; a/sin A=2R; S=bc sin A/2.", "b=3,c=4,A=90° thì a=5 và S=6.", "Dùng đúng góc xen giữa hai cạnh."], ["Tích vô hướng và đường thẳng", "u·v=u₁v₁+u₂v₂; ax+by+c=0 có pháp tuyến (a,b); d=|ax₀+by₀+c|/√(a²+b²).", "Khoảng cách O đến 3x+4y−10=0 bằng 2.", "Không nhầm vectơ chỉ phương với pháp tuyến."], ["Elip, hypebol, parabol", "Elip x²/a²+y²/b²=1 có c²=a²−b² (a>b); hypebol x²/a²−y²/b²=1 có c²=a²+b².", "Elip x²/25+y²/9=1 có tiêu điểm (±4,0).", "Không dùng cùng công thức c cho cả hai conic."], ["Quy tắc đếm", "A(n,k)=n!/(n−k)!; C(n,k)=n!/[k!(n−k)!]; P(A)=n(A)/n(Ω) khi đồng khả năng.", "Chọn 2 trong 5 người có C(5,2)=10 cách.", "Chỉ dùng tổ hợp khi thứ tự không quan trọng."], ["Số liệu và sai số", "Trung bình bằng tổng giá trị chia số quan sát; khoảng biến thiên bằng max−min.", "Dãy 2,3,7 có trung bình 4 và khoảng biến thiên 5.", "Không nhầm sai số tuyệt đối với sai số tương đối."], ["Phương trình lượng giác", "sin x=sin α ⇒ x=α+2kπ hoặc x=π−α+2kπ; tan x=tan α ⇒ x=α+kπ.", "sin x=1/2 có nghiệm π/6+2kπ hoặc 5π/6+2kπ.", "Không bỏ họ nghiệm thứ hai của sin."], ["Cấp số", "CSC: uₙ=u₁+(n−1)d; CSN: uₙ=u₁qⁿ⁻¹.", "CSC u₁=2,d=3 có u₅=14.", "Chỉ số mũ của công bội là n−1."], ["Giới hạn và liên tục", "Rút gọn nhân tử chung khi gặp 0/0; liên tục tại a khi lim f(x)=f(a).", "lim x→2 (x²−4)/(x−2)=4.", "0/0 không phải kết quả giới hạn."], ["Mũ và lôgarit", "logₐ(xy)=logₐx+logₐy với a>0,a≠1,x,y>0.", "log₂(x−1)=3 ⇒ x=9, thỏa x>1.", "Kiểm tra điều kiện xác định trước khi kết luận."], ["Quy tắc đạo hàm", " (uv)′=u′v+uv′; (f(g(x)))′=f′(g(x))g′(x).", "y=(2x+1)³ ⇒ y′=6(2x+1)².", "Không quên đạo hàm hàm bên trong."], ["Quan hệ song song", "Hai mặt phẳng phân biệt cùng chứa hai cặp đường thẳng cắt nhau tương ứng song song thì song song.", "Trong hình hộp ABCD.A′B′C′D′, (ABCD) song song (A′B′C′D′).", "Hai đường không cắt nhau trong không gian chưa chắc song song."], ["Quan hệ vuông góc", "Đường thẳng vuông góc hai đường cắt nhau trong mặt phẳng thì vuông góc mặt phẳng.", "Trong hình lập phương, AA′ vuông góc AB và AD nên AA′ vuông góc (ABCD).", "Hai đường dùng để chứng minh phải cắt nhau."], ["Thống kê và độc lập", "Nếu A,B độc lập thì P(A∩B)=P(A)P(B); trung bình ghép nhóm dùng giá trị đại diện.", "Hai lần tung đồng xu cân đối độc lập, xác suất cùng ngửa là 1/4.", "Độc lập khác xung khắc."], ["Khảo sát hàm số", "Xét miền xác định, đạo hàm, dấu đạo hàm, giới hạn và tiệm cận; so sánh giá trị tại điểm tới hạn và đầu mút khi tìm GTLN/GTNN trên đoạn.", "f(x)=x²−4x trên [0,3] có GTNN −4 tại x=2, GTLN 0 tại x=0.", "f′=0 chưa đủ để kết luận cực trị."], ["Tích phân và diện tích", "∫ₐᵇ f(x)dx=F(b)−F(a); diện tích giữa hai đồ thị là ∫ₐᵇ |f−g| dx.", "∫₀² x dx=2.", "Diện tích không âm; tích phân có thể âm."], ["Vectơ Oxyz", "AB=(xB−xA,yB−yA,zB−zA); độ dài bằng căn tổng bình phương tọa độ.", "A(1,0,2),B(3,1,0) ⇒ AB=(2,1,−2), độ dài 3.", "Lấy tọa độ điểm cuối trừ điểm đầu."], ["Phương trình trong Oxyz", "Mặt phẳng ax+by+cz+d=0 có pháp tuyến (a,b,c); mặt cầu tâm I bán kính R có tổng bình phương khoảng cách tọa độ bằng R².", "Mặt cầu tâm O bán kính 3: x²+y²+z²=9.", "Không nhầm R với R²."], ["Độ phân tán", "Phương sai ghép nhóm s²=Σnᵢ(xᵢ−x̄)²/n; độ lệch chuẩn s=√s².", "Hai giá trị 2 và 4 có tần số bằng nhau: trung bình 3, phương sai 1.", "Độ lệch chuẩn cùng đơn vị với dữ liệu."], ["Xác suất có điều kiện", "P(A|B)=P(A∩B)/P(B); Bayes: P(A|B)=P(B|A)P(A)/P(B), với P(B)>0.", "P(A)=0,4; P(B|A)=0,5; P(B)=0,25 ⇒ P(A|B)=0,8.", "Không đảo P(A|B) thành P(B|A)."]];

// V20: transparent recommendations from existing submitted attempts.
let planGrade='12', planSize=10;
function planRows(g){
 return topicStats().filter(r=>r.topic.grade===g).map(r=>({...r,total:Number.isFinite(r.total)&&r.total>0?r.total:0,correct:Number.isFinite(r.correct)?Math.max(0,r.correct):0})).map(r=>({...r,ratio:r.total?Math.min(1,r.correct/r.total):null,priority:r.wrong?0:!r.total?1:r.correct/r.total<.8?2:3})).sort((a,b)=>a.priority-b.priority||b.wrong-a.wrong||(a.ratio??0)-(b.ratio??0)||a.topic.id-b.topic.id);
}
function planQuestions(id,size){
 const wrong=Object.keys(state.wrong).map(k=>byQuestion.get(k)).filter(q=>q&&q.topic===id);
 const first=draw(wrong,Math.min(size,Math.ceil(size/2)));
 return [...first,...draw(bank[id].filter(q=>!first.includes(q)),size-first.length)];
}
function renderPlan(){
 const rows=planRows(planGrade), next=rows[0];
 app.innerHTML=`<section class="hero"><h1>Lộ trình cá nhân</h1><p>Gợi ý từ các lượt luyện đã nộp, lịch sử thi còn lưu và sổ câu sai. Không phải đánh giá năng lực chính thức.</p></section><section class="box"><h2>Chọn mục tiêu hôm nay</h2><div class="buttons">${['10','11','12'].map(g=>`<button data-plan-grade="${g}" aria-pressed="${g===planGrade}">Lớp ${g}</button>`).join('')}</div><div class="buttons">${[5,10,20].map(n=>`<button data-plan-size="${n}" aria-pressed="${n===planSize}">${n} câu</button>`).join('')}</div><h3>Gợi ý tiếp theo: ${esc(next.topic.title)}</h3><p>Ưu tiên câu sai, chủ đề chưa luyện, sau đó chủ đề dưới 80%.</p><button class="primary" data-plan-start="${next.topic.id}">Bắt đầu ${planSize} câu</button> <button data-topic="${next.topic.id}">Ôn lý thuyết</button></section><h2>Thứ tự ôn tập</h2><div class="grid">${rows.map(r=>`<article class="card"><h3>${esc(r.topic.title)}</h3><p>${r.total?`${Math.round(r.ratio*100)}% đúng · ${r.total} lượt câu`:'Chưa có dữ liệu'} · ${r.wrong} câu sai</p>${r.total?`<progress max="100" value="${Math.round(r.ratio*100)}"></progress>`:''}<button data-plan-start="${r.topic.id}">Luyện ${planSize} câu</button></article>`).join('')}</div>`;
}

// V21: mô hình trực quan, không dùng thư viện ngoài.
function visualModel(kind,a,b,c){
 if(kind==='quad')return {f:x=>a*x*x+b*x+c,info:`Đỉnh: (${(-b/(2*a)).toFixed(2)}; ${(c-b*b/(4*a)).toFixed(2)}). Δ = ${b*b-4*a*c}.`,eq:`y = ${a}x² + (${b})x + (${c})`};
 if(kind==='sin')return {f:x=>a*Math.sin(b*x)+c,info:`Biên độ: ${Math.abs(a)}; chu kỳ: ${(2*Math.PI/Math.abs(b)).toFixed(2)} rad.`,eq:`y = ${a} sin(${b}x) + (${c})`};
 if(kind==='exp')return {f:x=>Math.pow(2,x)*a+c,info:`Hàm mũ cơ số 2; hệ số ${a}, tịnh tiến đứng ${c}.`,eq:`y = ${a}·2ˣ + (${c})`};
 if(kind==='abs')return {f:x=>a*Math.abs(x-b)+c,info:`Đỉnh (${b}; ${c}).`,eq:`y = ${a}|x − (${b})| + (${c})`};
 if(kind==='line')return {f:x=>a*x+c,info:`Hệ số góc: ${a}; tung độ gốc: ${c}.`,eq:`y = ${a}x + (${c})`};
 return {f:x=>a*x*x+c,info:`Diện tích dưới đồ thị trên [0; ${b}]: ${(a*b*b*b/3+c*b).toFixed(3)} (a, c dương).`,eq:`y = ${a}x² + ${c}`};
}
function renderVisual(){
 app.innerHTML=`<section class="hero"><h1>Toán học trực quan</h1><p>Thay đổi tham số để khám phá đồ thị và hình học tọa độ.</p></section><section class="box" id="visual21"><label for="vkind">Mô hình</label> <select id="vkind"><option value="quad">Hàm bậc hai</option><option value="sin">Hàm sin</option><option value="line">Đường thẳng</option><option value="area">Tích phân và diện tích</option><option value="circle">Đường tròn</option><option value="exp">Hàm mũ cơ số 2</option><option value="abs">Hàm giá trị tuyệt đối</option></select><div id="vcontrols" style="display:grid;gap:12px;margin:16px 0">${['a','b','c'].map((k,i)=>`<label id="vl${k}">${k} = <output id="vo${k}">${i===2?0:1}</output><input id="v${k}" type="range" min="-4" max="4" step="1" value="${i===2?0:1}" style="display:block;width:100%"></label>`).join('')}</div><div id="vplot"></div><p id="vinfo" aria-live="polite"></p><button id="vreset">Đặt lại</button></section>`;
 const get=id=>document.getElementById(id), kind=get('vkind');
 function draw(){let k=kind.value;const inputs=['a','b','c'].map(x=>get('v'+x));inputs.forEach((el,i)=>{el.min=(k==='area'||(k==='circle'&&i===2))?1:-4;el.max=4;});let [a,b,c]=inputs.map(el=>Number(el.value));if(k==='quad'&&a===0){a=1;inputs[0].value=1;}if(k==='sin'&&b===0){b=1;inputs[1].value=1;}[a,b,c]=inputs.map(el=>Number(el.value));['a','b','c'].forEach((x,i)=>get('vo'+x).textContent=[a,b,c][i]);get('vlb').hidden=k==='line'||k==='exp';const scale=k==='area'?Math.min(25,135/(a*b*b+c)):k==='circle'?15:25;const X=x=>180+x*scale,Y=y=>150-y*scale;let grid='';for(let i=-5;i<=5;i++){grid+=`<path d="M${X(i)} 0V300 M0 ${Y(i)}H360" stroke="currentColor" opacity=".12"/><text x="${X(i)+2}" y="165" font-size="9" fill="currentColor">${i}</text>`;}let shape='',info='';if(k==='circle'){shape=`<circle cx="${X(a)}" cy="${Y(b)}" r="${c*scale}" fill="none" stroke="#15966e" stroke-width="2.5"/><circle cx="${X(a)}" cy="${Y(b)}" r="3" fill="#15966e"/>`;info=`(x − (${a}))² + (y − (${b}))² = ${c*c}. Tâm (${a}; ${b}), bán kính ${c}.`;}else{const m=visualModel(k,a,b,c);let d='';for(let i=0;i<=360;i++){let x=(i-180)/scale;d+=(i?'L':'M')+i+' '+Y(m.f(x)).toFixed(2)+' ';}if(k==='area'){let p=`M${X(0)} ${Y(0)}`;for(let i=0;i<=100;i++){let x=b*i/100;p+=`L${X(x)} ${Y(m.f(x))}`;}shape+=`<path d="${p}L${X(b)} ${Y(0)}Z" fill="#15966e" opacity=".25"/>`;}shape+=`<path d="${d}" fill="none" stroke="#15966e" stroke-width="2.5"/>`;info=m.eq+'. '+m.info;}get('vplot').innerHTML=`<svg viewBox="0 0 360 300" role="img" aria-label="Đồ thị trên hệ trục tọa độ" style="width:100%;max-width:640px;display:block;margin:auto;border:1px solid currentColor;border-radius:12px;overflow:hidden">${grid}<path d="M0 150H360 M180 0V300" stroke="currentColor"/><text x="345" y="145" fill="currentColor">x</text><text x="185" y="14" fill="currentColor">y</text>${shape}</svg>`;get('vinfo').textContent=info;}
 kind.addEventListener('change',draw);['a','b','c'].forEach(x=>get('v'+x).addEventListener('input',draw));get('vreset').addEventListener('click',()=>{get('va').value=1;get('vb').value=1;get('vc').value=0;draw();});draw();
}

// V22: descriptive learning analytics, based only on recorded attempts.
function analysisRows(g){
 return topicStats().filter(r=>g==='all'||r.topic.grade===g).map(r=>{
 const pct=r.total?Math.round(100*r.correct/r.total):null;
 return {...r,pct,status:r.total===0?'Chưa học':r.total<5?'Ít dữ liệu':r.correct/r.total<0.6?'Ưu tiên ôn':r.correct/r.total<0.8?'Cần củng cố':'Đang làm tốt'};
 });
}
function analysisSummary(rows){
 const total=rows.reduce((s,r)=>s+r.total,0), correct=rows.reduce((s,r)=>s+r.correct,0);
 return {total,correct,pct:total?Math.round(100*correct/total):null,covered:rows.filter(r=>r.total>0).length};
}
function renderAnalysis(){
 const rows=analysisRows(statsGrade), s=analysisSummary(rows);
 const history=state.history.slice(0,10).reverse();
 const priorities=rows.filter(r=>r.status==='Ưu tiên ôn'||r.status==='Cần củng cố').sort((a,b)=>a.correct/a.total-b.correct/b.total||b.total-a.total);
 app.innerHTML=`<section class="hero"><h1>Phân tích học tập</h1><p>Nhận diện nội dung cần củng cố từ kết quả đã nộp.</p></section>
 <div class="buttons">${[['all','Tất cả'],['10','Lớp 10'],['11','Lớp 11'],['12','Lớp 12']].map(([id,label])=>`<button data-analysis-grade="${id}" aria-pressed="${statsGrade===id}">${label}</button>`).join('')}</div>
 <div class="overview"><article class="box stat"><strong>${s.pct===null?'—':s.pct+'%'}</strong>Tỉ lệ đúng trọn vẹn</article><article class="box stat"><strong>${s.correct}/${s.total}</strong>Lượt câu đúng</article><article class="box stat"><strong>${s.covered}/${rows.length}</strong>Chủ đề đã luyện</article></div>
 <section class="box"><h2>Ưu tiên học tiếp</h2>${priorities.length?priorities.slice(0,3).map(r=>`<p>${esc(r.topic.title)} · ${r.pct}% <button data-topic="${r.topic.id}">Ôn bài</button></p>`).join(''):'<p>Chưa có chủ đề đủ dữ liệu cần ưu tiên theo ngưỡng hiện tại. Hãy tiếp tục luyện tập.</p>'}<button data-view="plan">Mở lộ trình cá nhân</button></section>
 <h2>Kết quả theo chủ đề</h2><div class="grid">${rows.map(r=>`<article class="card"><span class="tag">Lớp ${r.topic.grade} · ${r.status}</span><h3>${esc(r.topic.title)}</h3><p>${r.pct===null?'Chưa có kết quả':r.correct+'/'+r.total+' lượt đúng · '+r.pct+'%'}</p>${r.pct===null?'':`<progress max="100" value="${r.pct}" aria-label="Tỉ lệ đúng"></progress>`}<p class="muted">${r.wrong} câu trong sổ sai</p><div class="buttons"><button data-topic="${r.topic.id}">Mở bài</button>${r.wrong?`<button data-review-topic="${r.topic.id}">Ôn câu sai</button>`:''}</div></article>`).join('')}</div>
 <section class="box"><h2>Điểm thi gần đây (toàn bộ khối)</h2>${history.length?history.map(r=>`<div style="margin:12px 0"><p>${new Date(r.date).toLocaleDateString('vi-VN')} · Mã đề ${r.number} · ${vi(r.score)}/10</p><progress max="10" value="${Math.max(0,Math.min(10,r.score))}" aria-label="Điểm thi"></progress></div>`).join(''):'<p>Chưa có đề thi đã nộp.</p>'}</section>
 <p class="muted">Tính theo lượt câu, không phải số câu duy nhất. Đúng/Sai chỉ tính đúng khi đủ bốn ý. Dữ liệu gồm lượt luyện tích lũy và tối đa 24 bài thi còn lưu. Dưới 5 lượt: ít dữ liệu; dưới 60%: ưu tiên ôn; từ 60% đến dưới 80%: củng cố; từ 80%: đang làm tốt. Đây là thống kê mô tả, không phải đánh giá năng lực chuẩn hóa.</p>`;
}

// V30: mixed review, prioritizing recorded errors and under-practised topics.
let reviewGrade30='12';
function mixedReview30(g,n=20){
 const rows=planRows(g), ids=new Set(rows.map(r=>r.topic.id));
 const wrong=Object.keys(state.wrong).filter(k=>state.wrong[k]===true).map(k=>byQuestion.get(k)).filter(q=>q&&ids.has(q.topic));
 const out=draw(wrong,Math.min(10,Math.floor(n/2))), used=new Set(out.map(q=>q.id));
 while(out.length<n){let added=false;for(const r of rows){if(out.length>=n)break;const pool=bank[r.topic.id].filter(q=>!used.has(q.id)&&!examIds.has(q.id));const q=draw(pool,1)[0];if(q){out.push(q);used.add(q.id);added=true;}}if(!added)break;}
 return out;
}
function renderReview30(){const rows=planRows(reviewGrade30);app.innerHTML=`<section class="hero"><h1>Ôn tập tổng hợp</h1><p>20 câu theo khối lớp, tối đa 10 câu sai đã lưu; phần còn lại luân phiên theo chủ đề ưu tiên.</p></section><section class="box"><div class="buttons">${['10','11','12'].map(g=>`<button data-mix-grade="${g}" aria-pressed="${g===reviewGrade30}">Lớp ${g}</button>`).join('')}</div><p>${rows.reduce((a,r)=>a+r.wrong,0)} câu trong sổ sai của khối lớp.</p><button class="primary" data-mix-start="1">Bắt đầu 20 câu</button></section><h2>Thứ tự ưu tiên</h2><div class="grid">${rows.map(r=>`<article class="card"><h3>${esc(r.topic.title)}</h3><p>${r.total?Math.round(r.ratio*100)+'% đúng':'Chưa luyện'} · ${r.wrong} câu sai</p><button data-topic="${r.topic.id}">Ôn lý thuyết</button></article>`).join('')}</div>`;}

function render(){
  if(view==='mixed30'){renderReview30();return;}
  if(view==='analysis'){renderAnalysis();return;}
  if(view==='visual'){renderVisual();return;}
  if(view==='plan'){renderPlan();return;}
  if(view==='home'){
    const learned=topics.filter(t=>state.best[t.id]>0).length;
    const mastered=topics.filter(t=>rate(t.id) >= 0.8).length;
    const high=state.history.length ? vi(Math.max(...state.history.map(r=>r.score)))+'/10' : '—';
    app.innerHTML=`<section class="hero"><p>Toán 10, 11 và 12 · Chương trình GDPT 2018</p><h1>Học Toán theo lộ trình</h1><p>Học công thức, phương pháp giải và ví dụ mở rộng của 22 chủ đề; luyện đề 90 phút và ôn câu sai.</p><div class="buttons"><button class="primary" data-view="plan">Lộ trình cá nhân</button><button data-view="mixed30">Ôn tổng hợp</button><button data-view="study">Chọn lớp</button><button data-view="exams">Vào phòng thi</button></div></section>
      <div class="overview"><article class="box stat"><strong>${learned}/22</strong>Chủ đề có câu làm đúng</article><article class="box stat"><strong>${mastered}/22</strong>Chủ đề đạt từ 80%</article><article class="box stat"><strong>${high}</strong>Điểm thi cao nhất đã lưu</article><article class="box stat"><strong>${Object.keys(state.wrong).length}</strong>Câu cần ôn lại</article><article class="box stat"><strong>${Object.keys(state.saved).length}</strong>Câu đã lưu</article><article class="box stat"><strong>${Object.keys(state.flashcards).length}/22</strong>Thẻ ghi nhớ đã thuộc</article></div>
      <h2>Lộ trình theo lớp</h2><div class="grid">${['10','11','12'].map(g=>{
        const list=topics.filter(t=>t.grade===g);
        const done=list.filter(t=>rate(t.id)>=0.8).length;
        const next=list.find(t=>rate(t.id)<0.8);
        return `<article class="card plan"><h3>Toán ${g}</h3><progress value="${done}" max="${list.length}" aria-label="Tiến độ Toán ${g}"></progress><small>${done}/${list.length} chủ đề đạt từ 80%</small><p>${next?'Gợi ý học tiếp: '+next.title:'Đã đạt mục tiêu của khối lớp.'}</p><button data-open-grade="${g}">Xem lộ trình lớp ${g}</button></article>`;
      }).join('')}</div>`;
  }else if(view==='study'){
    app.innerHTML=`<section class="hero"><h1>Học Toán THPT</h1><p>Ôn theo chủ đề, luyện đề có bấm giờ và làm lại các câu còn sai.</p><div class="stats"><span>22 chủ đề</span><span>20.414 câu luyện · ${bankCount.toLocaleString('vi-VN')} câu tính cả đề</span><span>200 đề chính · 20 đề chọn lọc</span></div></section>
    <section class="box study-controls" aria-label="Lọc chủ đề">
      <fieldset><legend>Chọn khối lớp</legend>
        <div class="study-grades">${[10,11,12].map(g=>`<button data-grade="${g}" aria-pressed="${String(g)===grade}">Lớp ${g}</button>`).join('')}</div>
      </fieldset>
      <label for="search">Tìm chủ đề trong lớp ${grade}</label>
      <input id="search" type="search" placeholder="Ví dụ: xác suất" value="${esc(query)}" autocomplete="off">
    </section><div class="grid" id="cards"></div>`;
    showCards();
  }else if(view==='exams'){
    app.innerHTML=`<section class="hero"><h1>Thi thử môn Toán</h1><p>90 phút · 12 câu nhiều lựa chọn · 4 câu Đúng/Sai · 6 câu trả lời ngắn</p></section>
    ${state.draft?`<div class="box"><strong>Mã đề ${state.draft.number} đang làm</strong> <button class="primary" data-action="resume">Tiếp tục</button></div>`:''}
    <details class="box" open><summary>20 đề luyện chọn lọc</summary>
    <p>Mỗi đề gồm các câu tuyển chọn và một bài mới có lời giải theo bước. Xem ma trận thực tế từng đề; mức độ nhận thức chưa được thẩm định.</p>
    <div class="grid">${curated15.map((_,i)=>`<article class="card"><h3>Mã đề ${201+i}</h3><button data-exam="${201+i}">Bắt đầu mã đề ${201+i}</button>${matrixHTML(201+i)}</article>`).join('')}</div></details>
    ${Array.from({length:20},(_,group)=>{
      const start=group*10+1;
      return `<details class="box" ${group===19?'open':''}><summary>Mã đề ${start} đến ${start+9}</summary>
      <div class="grid">${Array.from({length:10},(_,i)=>{
        const n=start+9-i;
        return `<article class="card"><h3>Mã đề ${n}</h3><p class="muted">${n>=101?'Biến thể luyện tập':n>=13||n<=4?'Biến thể luyện tập':'Đề có nội dung riêng'}</p><button data-exam="${n}">Bắt đầu mã đề ${n}</button>${matrixHTML(n)}</article>`;
      }).join('')}</div></details>`;
    }).reverse().join('')}
    <section class="box"><h2>Lịch sử thi thử</h2>${state.history.length?'<ul>'+state.history.slice(0,12).map(r=>`<li>${new Date(r.date).toLocaleString('vi-VN')} · Mã đề ${r.number} · <strong>${vi(r.score)}/10</strong> <button data-result="${r.date}">Xem bài</button></li>`).join('')+'</ul>':'<p>Chưa có bài đã nộp.</p>'}</section>`;
  }else if(view==='flashcards'){
    renderFlashcards();
  }else if(view==='saved'){
    const ids=Object.keys(state.saved).filter(id=>state.saved[id]===true&&byQuestion.has(id));
    app.innerHTML=`<section class="hero"><h1>Sổ câu đã lưu</h1><p>${ids.length} câu được đánh dấu để xem lại</p></section>${ids.length?`<div class="box"><button class="primary" data-action="startSaved">Luyện ngẫu nhiên tối đa 12 câu</button></div><ol>${ids.slice(0,80).map(id=>{const q=byQuestion.get(id);return `<li>${esc(q.prompt)} <small>· ${esc(topics[q.topic].title)}</small> <button data-saved-open="${id}">Mở câu</button> <button data-saved-toggle="${id}">Bỏ lưu</button></li>`}).join('')}</ol>${ids.length>80?`<p class="muted">Đang hiển thị 80 trong ${ids.length} câu đã lưu.</p>`:''}`:'<div class="box">Chọn “Lưu câu” khi đang học hoặc xem lời giải để tạo danh sách ôn tập cá nhân.</div>'}`;
  }else if(view==='review'){
    const ids=Object.keys(state.wrong).filter(id=>byQuestion.has(id));
    app.innerHTML=`<section class="hero"><h1>Sổ câu sai</h1><p>${ids.length} câu cần ôn lại</p></section>${ids.length?`<div class="box"><button class="primary" data-action="retryWrong">Luyện lại ${Math.min(ids.length,12)} câu</button></div><ol>${ids.slice(0,24).map(id=>`<li>${byQuestion.get(id).prompt}</li>`).join('')}</ol>`:'<div class="box">Những câu làm sai hoặc bỏ trống sẽ xuất hiện ở đây sau khi nộp bài.</div>'}`;
  }else if(view==='diagnostic'){
    renderDiagnostic();
  }else if(view==='drill'){
    renderDrill();
  }else if(view==='stats'){
    renderStats();
  }else if(view==='backup'){
    app.innerHTML=`<section class="hero"><h1>Sao lưu tiến độ</h1><p>Mang kết quả luyện tập, lịch sử thi và sổ câu sai sang trình duyệt khác.</p></section>
      <section class="box"><h2>Tải bản sao</h2><p>Tệp JSON chứa điểm đã lưu, thống kê luyện tập và câu sai. Hãy nộp bài thi đang làm trước khi chuyển thiết bị.</p><button class="primary" data-action="export">Tải tệp tiến độ</button></section>
      <section class="box"><h2>Khôi phục tiến độ</h2><p>Lịch sử thi, điểm luyện tập và sổ câu sai sẽ được thay bằng dữ liệu trong tệp. Bài thi đang làm trên thiết bị này vẫn có thể tiếp tục.</p><label for="backupFile">Chọn tệp JSON đã sao lưu</label><br><input id="backupFile" type="file" accept=".json,application/json"></section>`;
  }else if(view==='session'){
    renderSession();
  }else if(view==='result'){
    renderResult();
  }else if(view==='lesson'){
    const t=topics[session.topic];
    app.innerHTML=`<button data-view="study">← Chủ đề</button><section class="hero"><p>Lớp ${t.grade} · ${t.group}</p><h1>${t.title}</h1></section>
    <section class="box"><h2>Kiến thức cần nhớ</h2><p>${t.theory}</p></section>
    <section class="box"><h2>Ví dụ đã giải</h2><p>${t.example}</p></section>
    <section class="box"><h2>Học liệu mở rộng · ${lesson17[t.id][0]}</h2><h3>Phương pháp và công thức</h3><p>${esc(lesson17[t.id][1])}</p><h3>Ví dụ vận dụng</h3><p>${esc(lesson17[t.id][2])}</p><h3>Lỗi thường gặp</h3><p>${esc(lesson17[t.id][3])}</p><details><summary>Tự kiểm tra kiến thức</summary><p>Hãy giải lại ví dụ mà không nhìn kết quả, sau đó giải thích vì sao phương pháp trên phù hợp.</p></details></section>
    <div class="buttons"><button class="primary" data-practice="${t.id}">Luyện toàn bộ · ${bank[t.id].length} câu</button></div>
    <section class="box"><h2>Luyện nhanh theo dạng câu</h2><p>App lấy ngẫu nhiên tối đa 8 câu trong chủ đề. Điểm lượt luyện nhanh hiển thị sau khi nộp và câu sai được lưu vào sổ.</p>
    <div class="buttons"><label>Dạng câu <select id="quickType"><option value="">Tất cả</option>${['mc','tf','short'].filter(type=>bank[t.id].some(q=>q.type===type)).map(type=>`<option value="${type}">${part({type}).split(' · ')[1]}</option>`).join('')}</select></label>
    <button data-quick="${t.id}">Bắt đầu luyện nhanh</button></div></section>`;
  }
}
function getQuestions(){
  if(session.mode==='exam') return exams[session.number-1];
  if(session.mode==='practice') return bank[session.topic];
  return session.ids.map(id=>byQuestion.get(id));
}
function renderSession(){
  const questions=getQuestions(), q=questions[active], value=session.answers[q.id];
  const control=(name,v,label,checked)=>`<label class="choice"><input type="radio" name="${name}" value="${v}" ${checked?'checked':''}> ${label}</label>`;
  const inputs=q.type==='mc'
    ? q.options.map((option,i)=>control('answer',i,`<span>${'ABCD'[i]}. ${esc(option)}</span>`,value===String(i))).join('')
    : q.type==='tf'
      ? q.items.map(([label],i)=>`<div class="statement" role="group" aria-labelledby="statement${i}"><p id="statement${i}">${'abcd'[i]}) ${esc(label)}</p>${control('item'+i,'true','Đúng',value?.[i]==='true')}${control('item'+i,'false','Sai',value?.[i]==='false')}</div>`).join('')
      : `<label>Đáp số <input id="numeric" inputmode="decimal" autocomplete="off" value="${esc(value)}" placeholder="Nhập số"></label><small> Dùng dấu phẩy hoặc chấm cho phần thập phân.</small>`;
  app.innerHTML=`<h2>${session.mode==='exam'?'Thi thử · Mã đề '+session.number:session.mode==='practice'?topics[session.topic].title:session.mode==='quick'?'Luyện nhanh · '+topics[session.topic].title:session.mode==='drill'?'Luyện theo dạng câu':session.mode==='diagnostic'?'Kiểm tra đầu vào · Lớp '+session.grade:session.mode==='retryAttempt'?'Luyện lại câu chưa đúng của bài vừa xem':session.mode==='saved'?'Ôn câu đã lưu':'Luyện lại câu sai'}</h2>
    <div class="exam-layout"><aside class="box exam-side">${session.mode==='exam'?'<div class="clock" id="clock" aria-label="Thời gian còn lại"></div>':''}
    <span id="answered"></span><div class="palette">${questions.map((_,i)=>`<button data-index="${i}" class="${i===active?'active':''}" aria-label="Câu ${i+1}">${i+1}</button>`).join('')}</div>
    ${session.mode==='exam'?'<p id="flagCount" class="muted"></p>':''}<button class="primary" data-action="submit">Nộp bài</button></aside>
    <section class="box"><span class="tag">${session.mode==='exam'?part(q):topics[q.topic].title}</span>
    <fieldset id="answerInputs"><legend id="questionTitle" tabindex="-1">Câu ${active+1}. ${esc(q.prompt)}</legend>${inputs}</fieldset>
    <div class="buttons" style="margin-top:16px"><button data-action="toggleSaved" aria-pressed="${state.saved[q.id]===true}">${state.saved[q.id]===true?"★ Đã lưu câu":"☆ Lưu câu"}</button><button data-index="${active-1}" ${active===0?'disabled':''}>Câu trước</button><button data-index="${active+1}" ${active===questions.length-1?'disabled':''}>Câu tiếp</button>${session.mode==='exam'?'<button id="flagQuestion" data-action="flag" aria-pressed="false">Đánh dấu xem lại</button>':''}</div></section></div>`;
  updatePalette();
  tick();
}
function updatePalette(){
  const questions=getQuestions();
  document.getElementById('answered').textContent=questions.filter(q=>complete(q,session.answers[q.id])).length+'/'+questions.length+' câu đã trả lời';
  const flags=session.flags??{};
  app.querySelectorAll('.palette button').forEach((button,i)=>{
    const q=questions[i], marked=flags[q.id]===true, done=complete(q,session.answers[q.id]);
    button.classList.toggle('filled',done);
    button.classList.toggle('flagged',marked);
    button.textContent=(i+1)+(marked?' ★':'');
    button.setAttribute('aria-label',`Câu ${i+1}${marked?', đã đánh dấu':''}${done?', đã trả lời':''}`);
  });
  if(session.mode==='exam'){
    const count=questions.filter(q=>flags[q.id]===true).length;
    const marked=flags[questions[active].id]===true;
    const button=document.getElementById('flagQuestion');
    document.getElementById('flagCount').textContent=`${count} câu đánh dấu xem lại`;
    button.textContent=marked?'Bỏ đánh dấu':'Đánh dấu xem lại';
    button.setAttribute('aria-pressed',String(marked));
  }
}
function tick(){
  if(!state.draft) return;
  const left=Math.max(0,Math.ceil((state.draft.deadline-Date.now())/1000));
  if(left===0){
    const draft=state.draft;
    if(session===draft && view==='session') submit(true);
    else {
      record(draft,exams[draft.number-1]);
      notice.textContent='Bài thi đã hết giờ và được nộp tự động.';
      if(view==='exams') render();
    }
    return;
  }
  const clock=document.getElementById('clock');
  if(clock) clock.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
}
function record(attempt,questions){
  const score=questions.reduce((sum,q)=>sum+points(q,scoreQuestion(q,attempt.answers[q.id])),0);
  const correct=questions.filter(q=>scoreQuestion(q,attempt.answers[q.id])===full(q)).length;
  questions.forEach(q=>{
    if(scoreQuestion(q,attempt.answers[q.id])===full(q)) delete state.wrong[q.id];
    else state.wrong[q.id]=true;
  });
  if(attempt.mode!=='exam'){
    for(const q of questions){
      const row=state.practiceStats[q.topic]??={total:0,correct:0};
      row.total++;
      row.correct+=Number(scoreQuestion(q,attempt.answers[q.id])===full(q));
    }
  }
  if(attempt.mode==='practice'){
    state.rates[attempt.topic]=Math.max(correct/questions.length,rate(attempt.topic));
    state.best[attempt.topic]=Math.max(correct,state.best[attempt.topic]??0);
  }
  if(attempt.mode==='exam'){
    state.history.unshift({number:attempt.number,date:Date.now(),answers:attempt.answers,score:Number(score.toFixed(2))});
    state.history=state.history.slice(0,24);
    state.draft=null;
  }
  save();
}
function submit(expired=false){
  const questions=getQuestions();
  if(!expired){
    const missing=questions.filter(q=>!complete(q,session.answers[q.id])).length;
    const flagged=questions.filter(q=>session.flags?.[q.id]===true).length;
    const reminders=[];
    if(missing) reminders.push(missing+' câu chưa hoàn thành');
    if(flagged) reminders.push(flagged+' câu đang đánh dấu xem lại');
    if(reminders.length && !window.confirm('Còn '+reminders.join(' và ')+'. Nộp bài ngay?')) return;
  }
  record(session,questions);
  if(expired) notice.textContent='Đã hết giờ. Bài thi đã được nộp tự động.';
  go('result');
  window.scrollTo(0,0);
}
function missedQuestions(questions,answers){
  return questions.filter(q=>scoreQuestion(q,answers[q.id])!==full(q));
}
function renderResult(){
  const questions=getQuestions();
  const missed=missedQuestions(questions,session.answers);
  const correct=questions.length-missed.length;
  const totals=Object.fromEntries(['mc','tf','short'].map(type=>[type,questions.filter(q=>q.type===type).reduce((s,q)=>s+points(q,scoreQuestion(q,session.answers[q.id])),0)]));
  const result=session.mode==='exam'?`${vi(totals.mc+totals.tf+totals.short)}/10 điểm`:`${correct}/${questions.length} câu đúng trọn vẹn`;
  const typeSummary=session.mode==='exam'?`<p>Phần I: ${vi(totals.mc)}/3 · Phần II: ${vi(totals.tf)}/4 · Phần III: ${vi(totals.short)}/3</p>`:'';
  app.innerHTML=`<section class="hero"><p>Kết quả ${session.mode==='exam'?'mã đề '+session.number:''}</p><h1>${result}</h1>${typeSummary}</section><div class="buttons">${missed.length?`<button class="primary" data-action="retryAttempt">Luyện lại ${missed.length} câu chưa đúng</button>`:''}<button data-view="review">Mở sổ câu sai</button><button data-view="${session.mode==='exam'?'exams':session.mode==='drill'?'drill':session.mode==='diagnostic'?'diagnostic':'study'}">Về danh sách</button></div>
  ${session.mode==='diagnostic'?diagnosticSummary(questions,session.answers):''}
  <div class="buttons box" aria-label="Lọc lời giải">${[['all','Tất cả'],['wrong','Sai hoặc chưa đúng hết'],['blank','Bỏ trống']].map(([id,label])=>`<button data-result-filter="${id}" aria-pressed="${resultFilter===id}">${label}</button>`).join('')}</div>
  ${questions.map((q,i)=>{
    const value=session.answers[q.id], n=scoreQuestion(q,value), ok=n===full(q);
    const blank=q.type==='tf'?Object.keys(value??{}).length===0:!complete(q,value);
    if((resultFilter==='wrong'&&(ok||blank))||(resultFilter==='blank'&&!blank)) return '';
    const chosen=q.type==='mc'?q.options[Number(value)]:value;
    const tfLabel=v=>v==='true'?'Đúng':v==='false'?'Sai':'Bỏ trống';
    const explanation=q.type==='tf'?`<ol type="a">${q.items.map(([label,answer,text],j)=>`<li>${esc(label)} <strong>${answer?'Đúng':'Sai'}.</strong> Bạn chọn ${tfLabel(value?.[j])}. ${esc(text)}</li>`).join('')}</ol>`
      :`<p>Bạn trả lời: ${esc(chosen||'Bỏ trống')}. Đáp án: <strong>${esc(q.type==='mc'?q.options[q.correct]:vi(q.answer))}</strong>.</p><p>${esc(q.explanation)}</p>`;
    return `<details class="box"><summary>Câu ${i+1} · <strong class="${ok?'correct':'incorrect'}">${ok?'Đúng':q.type==='tf'?`${n}/4 ý đúng`:'Cần ôn lại'}${session.mode==='exam'?' · '+vi(points(q,n))+' điểm':''}</strong></summary><p>${esc(q.prompt)}</p><button data-saved-toggle="${q.id}" aria-pressed="${state.saved[q.id]===true}">${state.saved[q.id]===true?'★ Đã lưu câu':'☆ Lưu câu'}</button><div class="explain">${explanation}</div></details>`;
  }).join('')||'<p class="box">Không có câu phù hợp với bộ lọc.</p>'}`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button) return;
  const d=button.dataset;
  if(d.view) go(d.view);
  else if(d.mixGrade){reviewGrade30=d.mixGrade;renderReview30();}
  else if(d.mixStart){session={mode:'drill',ids:mixedReview30(reviewGrade30).map(q=>q.id),answers:{}};active=0;go('session');}
  else if(d.planGrade){planGrade=d.planGrade;renderPlan();}
  else if(d.planSize){planSize=Number(d.planSize);renderPlan();}
  else if(d.planStart!==undefined){const id=Number(d.planStart);if(topics[id]){session={mode:'drill',ids:planQuestions(id,planSize).map(q=>q.id),answers:{}};active=0;go('session');}}
  else if(d.diagnosticGrade){
    const questions=diagnosticQuestions(d.diagnosticGrade);
    session={mode:'diagnostic',grade:d.diagnosticGrade,ids:questions.map(q=>q.id),answers:{}};
    active=0;go('session');
  }
  else if(d.flashGrade){flashGrade=d.flashGrade;flashIndex=0;flashFlipped=false;renderFlashcards();}
  else if(d.flashAction){
    const list=topics.filter(t=>t.grade===flashGrade);
    if(d.flashAction==='flip') flashFlipped=!flashFlipped;
    else if(d.flashAction==='previous') flashIndex=Math.max(0,flashIndex-1);
    else if(d.flashAction==='next') flashIndex=Math.min(list.length-1,flashIndex+1);
    else if(d.flashAction==='shuffle') flashIndex=Math.floor(Math.random()*list.length);
    else if(d.flashAction==='remember'&&d.flashTopic!==undefined) state.flashcards[d.flashTopic]=true;
    else if(d.flashAction==='review'&&d.flashTopic!==undefined) delete state.flashcards[d.flashTopic];
    if(d.flashAction==='remember'||d.flashAction==='review') save();
    if(['previous','next','shuffle'].includes(d.flashAction)) flashFlipped=false;
    renderFlashcards();
  }
  else if(d.resultFilter){resultFilter=d.resultFilter;renderResult();}
  else if(d.savedOpen){session={mode:'saved',ids:[d.savedOpen],answers:{}};active=0;go('session');}
  else if(d.savedToggle){if(state.saved[d.savedToggle]) delete state.saved[d.savedToggle];else state.saved[d.savedToggle]=true;save();if(view==='result')renderResult();else render();}
  else if(d.action==='toggleSaved' && view==='session'){const q=getQuestions()[active];if(state.saved[q.id])delete state.saved[q.id];else state.saved[q.id]=true;save();renderSession();}
  else if(d.action==='startSaved'){const ids=draw(Object.keys(state.saved).filter(id=>state.saved[id]===true&&byQuestion.has(id)).map(id=>byQuestion.get(id)),12).map(q=>q.id);if(ids.length){session={mode:'saved',ids,answers:{}};active=0;go('session');}}
  else if(d.analysisGrade){statsGrade=d.analysisGrade;renderAnalysis();}
  else if(d.statsGrade){statsGrade=d.statsGrade;renderStats();}
  else if(d.openGrade){grade=d.openGrade;query='';go('study');}
  else if(d.grade){grade=d.grade;query='';render();}
  else if(d.topic){session={topic:Number(d.topic)};go('lesson');}
  else if(d.practice){
    session={mode:'practice',topic:Number(d.practice),answers:{}};active=0;go('session');
  }else if(d.quick!==undefined){
    const topic=Number(d.quick), type=document.getElementById('quickType').value;
    const available=bank[topic].filter(q=>!type||q.type===type);
    session={mode:'quick',topic,ids:draw(available,8).map(q=>q.id),answers:{}};
    active=0;go('session');
  }else if(d.exam){
    tick();
    const number=Number(d.exam);
    if(!state.draft || state.draft.number!==number){
      if(state.draft && !window.confirm('Bắt đầu đề mới sẽ thay thế đề đang làm. Tiếp tục?')) return;
      state.draft={mode:'exam',number,deadline:Date.now()+90*60000,answers:{}};
      save();
    }
    session=state.draft;active=session.index??0;go('session');
  }else if(d.result){
    const row=state.history.find(r=>r.date===Number(d.result));
    if(row){session={...row,mode:'exam'};go('result');}
  }else if(d.index!==undefined){
    active=Number(d.index);
    if(session.mode==='exam'){session.index=active;save();}
    renderSession();
    document.getElementById('questionTitle')?.focus();
  }else if(d.action==='resume'){
    tick();
    if(state.draft){session=state.draft;active=session.index??0;go('session');}
  }else if(d.action==='submit') submit();
  else if(d.action==='flag' && session.mode==='exam'){
    const q=getQuestions()[active];
    session.flags??={};
    if(session.flags[q.id]===true) delete session.flags[q.id];
    else session.flags[q.id]=true;
    save();
    updatePalette();
  }
  else if(d.action==='export') backupFile();
  else if(d.action==='startDrill'){
    const questions=draw(drillPool(drillSettings),drillSettings.size);
    if(questions.length){session={mode:'drill',ids:questions.map(q=>q.id),answers:{}};active=0;go('session');}
  }else if(d.reviewTopic!==undefined){
    const topic=Number(d.reviewTopic);
    const ids=Object.keys(state.wrong).filter(id=>byQuestion.get(id)?.topic===topic).slice(0,12);
    if(ids.length){session={mode:'review',ids,answers:{}};active=0;go('session');}
  }else if(d.action==='retryAttempt' && view==='result'){
    const ids=missedQuestions(getQuestions(),session.answers).map(q=>q.id);
    if(ids.length){session={mode:'retryAttempt',ids,answers:{}};active=0;go('session');}
  }
  else if(d.action==='retryWrong'){
    session={mode:'review',ids:Object.keys(state.wrong).filter(id=>byQuestion.has(id)).slice(0,12),answers:{}};
    active=0;go('session');
  }
});
app.addEventListener('input',event=>{
  const field=event.target;
  if(field.id==='search'){query=field.value;showCards();return;}
  if(!field.closest('#answerInputs')) return;
  const q=getQuestions()[active];
  if(q.type==='tf'){
    session.answers[q.id]??={};
    session.answers[q.id][Number(field.name.slice(4))]=field.value;
  }else session.answers[q.id]=field.value;
  if(session.mode==='exam') save();
  updatePalette();
});
app.addEventListener('change',async event=>{
  const setting=event.target.dataset.drillSetting;
  if(setting){
    drillSettings[setting]=setting==='size'?Number(event.target.value):event.target.value;
    refreshDrill();
    return;
  }
  if(event.target.id!=='backupFile') return;
  const field=event.target, file=field.files[0];
  if(!file) return;
  try {
    if(file.size>1000000) throw Error('Tệp sao lưu vượt quá 1 MB.');
    const restored=restoreSnapshot(JSON.parse(await file.text()));
    if(!window.confirm('Thay thế tiến độ và lịch sử thi bằng dữ liệu trong tệp này?')) return;
    state={...state,...restored};
    notice.textContent='Đã khôi phục tiến độ từ tệp.';
    save();
  } catch(error) {
    notice.textContent=error instanceof SyntaxError?'Tệp đã chọn không phải JSON hợp lệ.':error.message;
  } finally {
    field.value='';
  }
});
const shell=document.querySelector('.shell');
const menuToggle=document.getElementById('menuToggle');
const themeToggle=document.getElementById('themeToggle');
function setMenu(open){
  shell.classList.toggle('open',open);
  menuToggle.setAttribute('aria-expanded',String(open));
}
function setTheme(dark){
  document.documentElement.dataset.theme=dark?'dark':'light';
  themeToggle.setAttribute('aria-pressed',String(dark));
}
try{
  const theme=localStorage.getItem('toan-thpt-theme');
  setTheme(theme?theme==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches);
}catch{setTheme(false);}
themeToggle.addEventListener('click',()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  setTheme(dark);
  try{localStorage.setItem('toan-thpt-theme',dark?'dark':'light');}catch{}
});
menuToggle.addEventListener('click',()=>setMenu(menuToggle.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){
    setMenu(false);
    menuToggle.focus();
  }
});
go('home');
tick();
setInterval(tick,1000);
if ('serviceWorker' in navigator && location.protocol!=='file:') navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).catch(()=>{});


