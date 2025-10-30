export type FacilityType = "gymnasium" | "park" | "pool" | "ski" | "event"

export interface Facility {
  id: string
  name: string
  type: FacilityType
  lat: number
  lon: number
  address: string
  description: string
  rating: number
  reviewCount: number
  congestion: "low" | "medium" | "high"
  amenities: string[]
  hours: string
  phone?: string
  website?: string
  image?: string
}

export interface Review {
  id: string
  facilityId: string
  userName: string
  rating: number
  comment: string
  date: string
  congestion: "low" | "medium" | "high"
}

export const facilityTypeLabels: Record<FacilityType, string> = {
  gymnasium: "体育館・スポーツセンター・ジム",
  park: "公園",
  pool: "プール",
  ski: "スキー場",
  event: "スポーツイベント",
}

export const facilityTypeColors: Record<FacilityType, string> = {
  gymnasium: "#FF6B35", // Orange
  park: "#4CAF50", // Green
  pool: "#2196F3", // Blue
  ski: "#00BCD4", // Cyan
  event: "#9C27B0", // Purple
}

// Mock facility data for Nagoya/Tokai region
export const facilities: Facility[] = [
  {
    id: "1",
    name: "名古屋市中スポーツセンター",
    type: "gymnasium",
    lat: 35.168,
    lon: 136.906,
    address: "愛知県名古屋市中区栄1-30-40",
    description: "名古屋市中区にある総合スポーツ施設。バスケットボール、バドミントン、卓球などが楽しめます。",
    rating: 4.2,
    reviewCount: 128,
    congestion: "medium",
    amenities: ["駐車場", "シャワー", "ロッカー", "Wi-Fi"],
    hours: "9:00-21:00",
    phone: "052-231-9511",
  },
  {
    id: "2",
    name: "鶴舞公園",
    type: "park",
    lat: 35.155,
    lon: 136.912,
    address: "愛知県名古屋市昭和区鶴舞1",
    description: "広大な敷地を持つ公園。ジョギング、ウォーキング、テニスコートなどが利用できます。",
    rating: 4.5,
    reviewCount: 342,
    congestion: "low",
    amenities: ["駐車場", "トイレ", "テニスコート", "野球場"],
    hours: "24時間",
  },
  {
    id: "3",
    name: "Mr.JUMP 大高店",
    type: "gymnasium",
    lat: 35.065,
    lon: 136.95,
    address: "愛知県名古屋市緑区南大高2-450",
    description: "日本最大級のトランポリンパーク。子供から大人まで楽しめる施設です。",
    rating: 4.7,
    reviewCount: 256,
    congestion: "high",
    amenities: ["駐車場", "ロッカー", "カフェ", "Wi-Fi"],
    hours: "10:00-20:00",
    phone: "052-629-5896",
    website: "https://mr-jump.jp",
  },
  {
    id: "4",
    name: "久屋大通公園",
    type: "park",
    lat: 35.171,
    lon: 136.908,
    address: "愛知県名古屋市中区丸の内3",
    description: "名古屋の中心部にある都市公園。ヨガイベントやランニングに最適。",
    rating: 4.3,
    reviewCount: 189,
    congestion: "medium",
    amenities: ["トイレ", "カフェ", "Wi-Fi"],
    hours: "24時間",
  },
  {
    id: "5",
    name: "ジャンプパーク羽島",
    type: "gymnasium",
    lat: 35.32,
    lon: 136.7,
    address: "岐阜県羽島市福寿町間島6-52",
    description: "東海地方最大級のトランポリン施設。様々なアトラクションが楽しめます。",
    rating: 4.6,
    reviewCount: 198,
    congestion: "medium",
    amenities: ["駐車場", "ロッカー", "自動販売機"],
    hours: "10:00-19:00",
    phone: "058-372-6677",
  },
  {
    id: "6",
    name: "白川公園",
    type: "park",
    lat: 35.158,
    lon: 136.899,
    address: "愛知県名古屋市中区栄2-17",
    description: "名古屋市科学館に隣接する公園。ジョギングやウォーキングに人気。",
    rating: 4.1,
    reviewCount: 145,
    congestion: "low",
    amenities: ["トイレ", "駐車場"],
    hours: "24時間",
  },
  {
    id: "7",
    name: "コナミスポーツクラブ 栄",
    type: "gymnasium",
    lat: 35.169,
    lon: 136.905,
    address: "愛知県名古屋市中区栄3-4-5",
    description: "充実した設備を持つフィットネスジム。プールやスタジオプログラムも豊富。",
    rating: 4.4,
    reviewCount: 287,
    congestion: "high",
    amenities: ["駐車場", "シャワー", "ロッカー", "プール", "サウナ"],
    hours: "平日 9:00-23:00 / 土日 9:00-21:00",
    phone: "052-241-0808",
  },
  {
    id: "8",
    name: "名古屋市港スポーツセンター",
    type: "gymnasium",
    lat: 35.095,
    lon: 136.885,
    address: "愛知県名古屋市港区港明1-10-1",
    description: "港区の総合スポーツ施設。体育館、プール、トレーニングルームを完備。",
    rating: 4.0,
    reviewCount: 156,
    congestion: "low",
    amenities: ["駐車場", "シャワー", "ロッカー", "プール"],
    hours: "9:00-21:00",
    phone: "052-654-4092",
  },
]

export const reviews: Review[] = [
  {
    id: "r1",
    facilityId: "3",
    userName: "田中太郎",
    rating: 5,
    comment: "子供たちが大喜びでした！スタッフの方も親切で、安全に楽しめました。",
    date: "2025-01-15",
    congestion: "high",
  },
  {
    id: "r2",
    facilityId: "3",
    userName: "佐藤花子",
    rating: 4,
    comment: "週末は混雑していますが、平日の午前中は空いていておすすめです。",
    date: "2025-01-10",
    congestion: "medium",
  },
  {
    id: "r3",
    facilityId: "2",
    userName: "鈴木一郎",
    rating: 5,
    comment: "朝のジョギングに最適です。桜の季節は特に美しい！",
    date: "2025-01-08",
    congestion: "low",
  },
  {
    id: "r4",
    facilityId: "7",
    userName: "山田美咲",
    rating: 4,
    comment: "設備が充実していて、スタジオプログラムも豊富です。",
    date: "2025-01-12",
    congestion: "high",
  },
]
