export type OrderStatus = 'pending' | 'paid' | 'expired' | 'failed'

export interface IOrder {
  id: string
  invoice_id: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  amount: number
  status: OrderStatus
  access_link?: string
  access_token?: string
  email_sent: boolean
  email_sent_at?: string
  created_at: string
  paid_at?: string
  meta_event_sent: boolean
  payment_method?: string
}

export type AccessItemType = 'link' | 'bonus' | 'info'

export interface IAccessItem {
  id: string
  title: string
  description?: string
  url?: string
  type: AccessItemType
  icon: string
  sort_order: number
  visible: boolean
  created_at: string
  updated_at: string
}

export interface IConfig {
  product_price: string
  product_name: string
  promo_active: string
  promo_price: string
  email_subject: string
  telegram_link: string
  meta_pixel_id: string
  meta_capi_token: string
  meta_test_event_code: string
  brevo_from_name: string
  brevo_from_email: string
  pakasir_sandbox: string
}

export interface IPakasirWebhookPayload {
  order_id: string
  status: string
  amount: number
  project: string
  payment_method: string
  completed_at: string
}
