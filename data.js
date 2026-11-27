// ============================================================================
// DỮ LIỆU THỰC NGHIỆM & MÔ HÌNH SỐ — TRÍCH XUẤT TỪ GRCS-APP & LUẬN ÁN TIẾN SĨ
// NCS. Nguyễn Hải Hà — Trường Đại học Giao thông Vận tải (2026)
// ============================================================================

export const PRESSURE_LEVELS = [18, 36, 54, 72, 90, 108, 120];

export const APP_PILLARS = [
  {
    id: 'basis',
    name: '1. Cơ sở & Lựa chọn',
    color: '#4e7ab9',
    tabs: [
      { title: 'Tổng quan đề tài', desc: 'Đặt vấn đề, mục tiêu, 18 thí nghiệm MHVL 1:20 & Plaxis 3D.' },
      { title: 'Cơ sở lựa chọn mô hình', desc: 'Luận giải tỷ lệ 1:20 (D/d<sub>50</sub> ≈ 20), điều kiện tương tự trọng lực 1g.' },
    ],
  },
  {
    id: 'model',
    name: '2. Mô hình & Quá trình',
    color: '#f5b731',
    tabs: [
      { title: 'Mô hình thí nghiệm', desc: 'Thùng Φ380×1000 mm, trụ D = 40 mm, L = 600 mm, nhóm 2×2.' },
      { title: 'Chế tạo mô hình', desc: 'Đất yếu Thường Tín (I<sub>L</sub> = 0,78–1,5), cột đá I<sub>D</sub> ≥ 0,95, lưới T = 200 kN/m.' },
      { title: 'Quy trình thí nghiệm', desc: '13 bước chuẩn hóa, gia tải CRP tốc độ 0,061 mm/phút.' },
      { title: 'Kiểm soát chất lượng (QC)', desc: 'Màng PE + mỡ silicon (μ &lt; 0,1), hiệu chỉnh LVDT ±0,01 mm.' },
    ],
  },
  {
    id: 'results',
    name: '3. Kết quả & Phân tích',
    color: '#10b981',
    tabs: [
      { title: 'Mô phỏng TN & Kết quả', desc: 'Tương tác động tải – lún – ứng suất – biến dạng lưới.' },
      { title: 'So sánh đa phương án', desc: 'Đối chiếu I<sub>L</sub> (0,78 / 1,0 / 1,5) và s/D (2,5 / 3,0 / 3,5).' },
      { title: 'Phân tích cơ chế', desc: 'Hiệu ứng vòm (BS 8006), màng kéo lưới ĐKT, phình nở 2,5D–4D.' },
      { title: 'Phân tích ứng xử', desc: 'Sức chịu tải q<sub>ult</sub>, mô đun E<sub>50</sub>, hệ số tập trung ứng suất n.' },
      { title: 'Mô phỏng số (Plaxis 3D)', desc: 'Độ tin cậy R<sup>2</sup> &gt; 0,94, RMSE &lt; 7%; khảo sát E<sub>c</sub>, E<sub>s</sub>, J, s/D.' },
      { title: 'Công thức đề xuất', desc: 'Tính q<sub>ult</sub>, σ<sub>c</sub>, σ<sub>s</sub>, n và hệ số giảm lún β theo phạm vi áp dụng.' },
      { title: 'Kết luận & Vận dụng', desc: 'Áp dụng dự án Đường ven sông Lam (Nghệ An).' },
    ],
  },
];

export const SINGLE_COLUMN_DATA = {
  IL_078: {
    label: 'I<sub>L</sub> = 0,78 (Dẻo chảy, c<sub>u</sub> = 20 kPa)',
    cu: 20,
    noGrid: { qult: 378, E50: 21.0, curve: [[0.5,99.8],[1.0,201.5],[1.5,264.4],[2.0,299.2],[2.5,335.7],[3.0,364.2],[3.5,375.6],[4.0,381.8]] },
    withGrid: { qult: 426, E50: 25.0, deltaPct: 12.7, e50Pct: 19.3, curve: [[0.5,145.7],[1.0,240.9],[1.5,289.2],[2.0,343.9],[2.5,385.1],[3.0,411.2],[3.5,426.5],[4.0,429.3]] },
  },
  IL_10: {
    label: 'I<sub>L</sub> = 1,00 (Dẻo chảy–Chảy, c<sub>u</sub> = 10 kPa)',
    cu: 10,
    noGrid: { qult: 187, E50: 9.35, curve: [[0.5,47],[1.0,78],[1.5,108],[2.0,137],[2.5,153],[3.0,163],[3.5,170],[4.0,180]] },
    withGrid: { qult: 227, E50: 11.33, deltaPct: 21.4, e50Pct: 21.2, curve: [[0.5,70],[1.0,110],[1.5,132],[2.0,151],[2.5,170],[3.0,190],[3.5,204],[4.0,216]] },
  },
  IL_15: {
    label: 'I<sub>L</sub> = 1,50 (Chảy, c<sub>u</sub> = 5 kPa)',
    cu: 5,
    noGrid: { qult: 148, E50: 4.00, curve: [[0.5,21.2],[1.0,40.8],[1.5,61.2],[2.0,80.0],[2.5,95.2],[3.0,110.4],[3.5,122.7],[4.0,132.0]] },
    withGrid: { qult: 188, E50: 5.08, deltaPct: 27.0, e50Pct: 27.0, curve: [[0.5,26.5],[1.0,51.0],[1.5,76.5],[2.0,100.0],[2.5,118.8],[3.0,138.0],[3.5,153.3],[4.0,165.0]] },
  },
};

export const GROUP_COLUMN_DATA = {
  sD_25: {
    label: 's/D = 2,5 (as = 12,57%)',
    color: '#0b5a8a',
    as: 12.57,
    settlement: [0.845, 1.92, 2.86, 4.136, 5.45, 6.68, 8.21],
    sigmaC: [56.02, 100.02, 132.03, 161.97, 180.11, 193.98, 199.02],
    sigmaS: [15.41, 29.97, 45.02, 62.12, 78.09, 93.14, 98.06],
    n: [3.64, 3.34, 2.93, 2.61, 2.31, 2.08, 2.03],
    strain: [0.45, 0.89, 1.35, 1.78, 2.25, 2.72, 3.01],
  },
  sD_30: {
    label: 's/D = 3,0 (as = 8,73%)',
    color: '#d97706',
    as: 8.73,
    settlement: [1.249, 2.65, 4.23, 6.12, 8.11, 10.41, 12.56],
    sigmaC: [56.12, 101.86, 137.95, 170.04, 188.01, 201.96, 207.23],
    sigmaS: [16.17, 31.42, 48.21, 66.88, 83.52, 99.33, 103.31],
    n: [3.47, 3.24, 2.86, 2.54, 2.25, 2.03, 2.01],
    strain: [0.52, 1.02, 1.56, 2.06, 2.57, 3.08, 3.44],
  },
  sD_35: {
    label: 's/D = 3,5 (as = 6,41%)',
    color: '#64748b',
    as: 6.41,
    settlement: [1.49, 3.42, 5.80, 8.82, 11.65, 14.48, 17.32],
    sigmaC: [57.02, 103.93, 147.01, 176.24, 197.07, 208.89, 216.05],
    sigmaS: [17.11, 33.23, 52.52, 70.54, 89.42, 102.41, 108.07],
    n: [3.33, 3.13, 2.80, 2.50, 2.20, 2.04, 2.00],
    strain: [0.57, 1.12, 1.67, 2.18, 2.748, 3.31, 3.67],
  },
};

export const NUMERICAL_SERIES = {
  Ec: {
    title: 'Ảnh hưởng Mô đun trụ E<sub>c</sub> (MPa) đến hệ số n',
    note: 'E<sub>c</sub> và E<sub>s</sub> là 2 yếu tố ảnh hưởng mạnh nhất (36–68%). E<sub>c</sub> tăng từ 15 → 55 MPa làm n tăng mạnh.',
    series: [
      { label: 'Ec = 15 MPa', color: '#64748b', values: [2.72, 2.53, 2.38, 2.18, 1.94, 1.86, 1.83] },
      { label: 'Ec = 25 MPa', color: '#0b5a8a', values: [3.56, 3.24, 2.98, 2.69, 2.37, 2.19, 2.10] },
      { label: 'Ec = 35 MPa', color: '#d97706', values: [4.25, 3.76, 3.42, 3.06, 2.68, 2.49, 2.40] },
      { label: 'Ec = 45 MPa', color: '#7c3aed', values: [4.40, 3.93, 3.59, 3.22, 2.93, 2.71, 2.66] },
      { label: 'Ec = 55 MPa', color: '#059669', values: [4.56, 4.32, 3.97, 3.51, 3.21, 2.90, 2.90] },
    ],
  },
  Es: {
    title: 'Ảnh hưởng Mô đun đất nền E<sub>s</sub> (MPa) đến hệ số n',
    note: 'Đất càng yếu (E<sub>s</sub> nhỏ), trụ gánh tải càng nhiều → n đạt tới 4,87 tại E<sub>s</sub> = 1 MPa, p = 18 kPa.',
    series: [
      { label: 'Es = 1 MPa', color: '#b01e2e', values: [4.87, 4.42, 3.90, 3.48, 3.03, 2.82, 2.76] },
      { label: 'Es = 2 MPa', color: '#d97706', values: [4.04, 3.59, 3.24, 2.84, 2.51, 2.29, 2.25] },
      { label: 'Es = 3 MPa', color: '#7c3aed', values: [3.90, 3.32, 3.06, 2.68, 2.34, 2.20, 2.18] },
      { label: 'Es = 4 MPa', color: '#0b5a8a', values: [3.56, 3.24, 2.98, 2.69, 2.37, 2.19, 2.10] },
      { label: 'Es = 5 MPa', color: '#059669', values: [3.13, 2.77, 2.48, 2.24, 2.02, 1.85, 1.73] },
    ],
  },
  J: {
    title: 'Ảnh hưởng Độ cứng lưới ĐKT J (MN/m) đến hệ số n',
    note: 'Đạt giá trị tối ưu tại J = 3 MN/m (n = 3,76 → 2,33). Tăng J &gt; 3 MN/m hiệu quả tăng thêm không đáng kể.',
    series: [
      { label: 'J = 1 MN/m', color: '#64748b', values: [3.51, 2.97, 2.68, 2.41, 2.13, 1.90, 1.80] },
      { label: 'J = 2 MN/m', color: '#0b5a8a', values: [3.56, 3.24, 2.98, 2.69, 2.37, 2.19, 2.10] },
      { label: 'J = 3 MN/m (Tối ưu)', color: '#059669', values: [3.76, 3.49, 3.19, 2.91, 2.57, 2.35, 2.33] },
      { label: 'J = 5 MN/m', color: '#7c3aed', values: [3.60, 3.12, 2.87, 2.58, 2.41, 2.18, 2.21] },
      { label: 'J = 8 MN/m', color: '#d97706', values: [3.55, 3.05, 2.78, 2.51, 2.30, 2.16, 2.05] },
    ],
  },
  sD: {
    title: 'Ảnh hưởng Tỷ lệ khoảng cách s/D đến hệ số n (Plaxis 3D)',
    note: 'n giảm khi tải trọng p tăng (từ ~3,5 về ~2,0) và thay đổi nhẹ theo s/D.',
    series: [
      { label: 's/D = 2,5', color: '#0b5a8a', values: [3.49, 3.19, 2.88, 2.49, 2.28, 2.07, 1.93] },
      { label: 's/D = 3,0', color: '#d97706', values: [3.56, 3.24, 2.98, 2.69, 2.37, 2.19, 2.10] },
    ],
  },
};

export const SONG_LAM_CASE = {
  sD_25: { label: 's/D = 2,5', as: 0.1257, n120: 1.97, beta: 0.891, settlementRedPct: '24%', plaxisDiff: '2,1%' },
  sD_30: { label: 's/D = 3,0', as: 0.0873, n120: 1.95, beta: 0.923, settlementRedPct: '16%', plaxisDiff: '2,4%' },
  sD_35: { label: 's/D = 3,5', as: 0.0641, n120: 1.92, beta: 0.944, settlementRedPct: '11%', plaxisDiff: '2,7%' },
};
