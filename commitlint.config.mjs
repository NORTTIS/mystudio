export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // Tính năng mới
        'fix',      // Sửa lỗi
        'docs',     // Tài liệu
        'style',    // Định dạng code (không thay đổi logic)
        'refactor', // Tái cấu trúc code
        'perf',     // Tối ưu hiệu năng
        'test',     // Viết test
        'build',    // Thay đổi build system (pnpm, config...)
        'ci',       // Thay đổi cấu hình CI/CD
        'chore',    // Các thay đổi nhỏ nhặt khác
        'revert',   // Khôi phục commit cũ
      ],
    ],
  },
}