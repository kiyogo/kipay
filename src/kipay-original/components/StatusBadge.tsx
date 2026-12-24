import { useI18n } from '../lib/i18n';

const STATUS_MAP: Record<string, { vi: string; en: string; cls: string }> = {
  created: { vi: 'Mới tạo', en: 'Created', cls: 'kp-tag-neutral' },
  pending: { vi: 'Chờ thanh toán', en: 'Awaiting Payment', cls: 'kp-tag-warn' },
  verifying: { vi: 'Đang xác minh', en: 'Verifying', cls: 'kp-tag-warn' },
  processing: { vi: 'Đang xử lý', en: 'Processing', cls: 'kp-tag-warn' },
  succeeded: { vi: 'Thành công', en: 'Succeeded', cls: 'kp-tag-success' },
  failed: { vi: 'Thất bại', en: 'Failed', cls: 'kp-tag-danger' },
  expired: { vi: 'Hết hạn', en: 'Expired', cls: 'kp-tag-neutral' },
  cancelled: { vi: 'Đã hủy', en: 'Cancelled', cls: 'kp-tag-neutral' },
  underpaid: { vi: 'Thanh toán thiếu', en: 'Underpaid', cls: 'kp-tag-anomaly' },
  overpaid: { vi: 'Thanh toán thừa', en: 'Overpaid', cls: 'kp-tag-anomaly' },
  refunding: { vi: 'Đang hoàn tiền', en: 'Refunding', cls: 'kp-tag-warn' },
  refunded: { vi: 'Đã hoàn tiền', en: 'Refunded', cls: 'kp-tag-neutral' },
  manual_review: { vi: 'Cần kiểm tra thủ công', en: 'Manual Review', cls: 'kp-tag-anomaly' },
  healthy: { vi: 'Hoạt động tốt', en: 'Operational', cls: 'kp-tag-success' },
  operational: { vi: 'Ổn định', en: 'Operational', cls: 'kp-tag-success' },
  degraded: { vi: 'Giảm hiệu năng', en: 'Degraded', cls: 'kp-tag-warn' },
  unconfigured: { vi: 'Chưa cấu hình khóa', en: 'Unconfigured', cls: 'kp-tag-neutral' },
  down: { vi: 'Ngưng hoạt động', en: 'Outage', cls: 'kp-tag-danger' },
  delivered: { vi: 'Đã gửi thành công', en: 'Delivered', cls: 'kp-tag-success' },
  retrying: { vi: 'Đang thử lại', en: 'Retrying', cls: 'kp-tag-warn' },
  dead_letter: { vi: 'Dead Letter (Lỗi)', en: 'Dead Letter', cls: 'kp-tag-danger' },
};

export function StatusBadge({ status }: { status: string }) {
  const { lang } = useI18n();
  const cfg = STATUS_MAP[status] ?? { vi: status, en: status, cls: 'kp-tag-neutral' };
  return <span className={`kp-tag ${cfg.cls}`}>{lang === 'vi' ? cfg.vi : cfg.en}</span>;
}
