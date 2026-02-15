;; Agent Bazaar Service Registry Contract
;; Manages service listings with x402 payment integration

;; Constants
(define-constant contract-owner tx-sender)
(define-constant err-owner-only (err u100))
(define-constant err-not-found (err u101))
(define-constant err-already-exists (err u102))
(define-constant err-invalid-price (err u103))
(define-constant err-unauthorized (err u104))

;; Data Variables
(define-data-var marketplace-fee-bps uint u100) ;; 1% fee (100 basis points)
(define-data-var total-services uint u0)
(define-data-var total-volume-sbtc uint u0)
(define-data-var total-volume-stx uint u0)
(define-data-var total-volume-usdcx uint u0)

;; Service structure
(define-map services
  { service-id: (string-ascii 64) }
  {
    owner: principal,
    name: (string-ascii 128),
    description: (string-utf8 512),
    endpoint: (string-ascii 256),
    price-sbtc: uint,
    price-stx: uint,
    price-usdcx: uint,
    category: (string-ascii 64),
    enabled: bool,
    total-calls: uint,
    revenue-sbtc: uint,
    revenue-stx: uint,
    revenue-usdcx: uint,
    created-at: uint,
    updated-at: uint
  }
)

;; Service owner lookup
(define-map service-owners
  { owner: principal, index: uint }
  { service-id: (string-ascii 64) }
)

;; Payment records
(define-map payments
  { payment-id: (string-ascii 64) }
  {
    service-id: (string-ascii 64),
    payer: principal,
    amount: uint,
    token: (string-ascii 10), ;; "sBTC", "STX", "USDCx"
    timestamp: uint,
    tx-hash: (optional (buff 32))
  }
)

;; Service categories
(define-map categories
  { category: (string-ascii 64) }
  { service-count: uint }
)

;; Read-only functions

(define-read-only (get-service (service-id (string-ascii 64)))
  (map-get? services { service-id: service-id })
)

(define-read-only (get-marketplace-fee-bps)
  (var-get marketplace-fee-bps)
)

(define-read-only (get-total-services)
  (var-get total-services)
)

(define-read-only (get-marketplace-stats)
  {
    total-services: (var-get total-services),
    total-volume-sbtc: (var-get total-volume-sbtc),
    total-volume-stx: (var-get total-volume-stx),
    total-volume-usdcx: (var-get total-volume-usdcx),
    marketplace-fee-bps: (var-get marketplace-fee-bps)
  }
)

(define-read-only (calculate-fee (amount uint))
  (/ (* amount (var-get marketplace-fee-bps)) u10000)
)

(define-read-only (get-payment (payment-id (string-ascii 64)))
  (map-get? payments { payment-id: payment-id })
)

;; Public functions

;; Register a new service
(define-public (register-service 
  (service-id (string-ascii 64))
  (name (string-ascii 128))
  (description (string-utf8 512))
  (endpoint (string-ascii 256))
  (price-sbtc uint)
  (price-stx uint)
  (price-usdcx uint)
  (category (string-ascii 64)))
  (let
    (
      (existing (map-get? services { service-id: service-id }))
      (current-count (var-get total-services))
    )
    (asserts! (is-none existing) err-already-exists)
    (asserts! (or (> price-sbtc u0) (> price-stx u0) (> price-usdcx u0)) err-invalid-price)
    
    (map-set services
      { service-id: service-id }
      {
        owner: tx-sender,
        name: name,
        description: description,
        endpoint: endpoint,
        price-sbtc: price-sbtc,
        price-stx: price-stx,
        price-usdcx: price-usdcx,
        category: category,
        enabled: true,
        total-calls: u0,
        revenue-sbtc: u0,
        revenue-stx: u0,
        revenue-usdcx: u0,
        created-at: block-height,
        updated-at: block-height
      }
    )
    
    ;; Update category count
    (map-set categories
      { category: category }
      { service-count: (+ (default-to u0 (get service-count (map-get? categories { category: category }))) u1) }
    )
    
    (var-set total-services (+ current-count u1))
    (ok service-id)
  )
)

;; Update service details
(define-public (update-service
  (service-id (string-ascii 64))
  (name (string-ascii 128))
  (description (string-utf8 512))
  (price-sbtc uint)
  (price-stx uint)
  (price-usdcx uint))
  (let
    (
      (service (unwrap! (map-get? services { service-id: service-id }) err-not-found))
    )
    (asserts! (is-eq (get owner service) tx-sender) err-unauthorized)
    
    (map-set services
      { service-id: service-id }
      (merge service {
        name: name,
        description: description,
        price-sbtc: price-sbtc,
        price-stx: price-stx,
        price-usdcx: price-usdcx,
        updated-at: block-height
      })
    )
    (ok true)
  )
)

;; Enable/disable service
(define-public (set-service-enabled (service-id (string-ascii 64)) (enabled bool))
  (let
    (
      (service (unwrap! (map-get? services { service-id: service-id }) err-not-found))
    )
    (asserts! (is-eq (get owner service) tx-sender) err-unauthorized)
    
    (map-set services
      { service-id: service-id }
      (merge service { enabled: enabled, updated-at: block-height })
    )
    (ok true)
  )
)

;; Record a payment (called by payment middleware)
(define-public (record-payment
  (payment-id (string-ascii 64))
  (service-id (string-ascii 64))
  (amount uint)
  (token (string-ascii 10)))
  (let
    (
      (service (unwrap! (map-get? services { service-id: service-id }) err-not-found))
      (fee (calculate-fee amount))
      (service-revenue (- amount fee))
    )
    (asserts! (get enabled service) err-not-found)
    
    ;; Record payment
    (map-set payments
      { payment-id: payment-id }
      {
        service-id: service-id,
        payer: tx-sender,
        amount: amount,
        token: token,
        timestamp: block-height,
        tx-hash: none
      }
    )
    
    ;; Update service stats
    (map-set services
      { service-id: service-id }
      (merge service {
        total-calls: (+ (get total-calls service) u1),
        revenue-sbtc: (if (is-eq token "sBTC") 
          (+ (get revenue-sbtc service) service-revenue) 
          (get revenue-sbtc service)),
        revenue-stx: (if (is-eq token "STX") 
          (+ (get revenue-stx service) service-revenue) 
          (get revenue-stx service)),
        revenue-usdcx: (if (is-eq token "USDCx") 
          (+ (get revenue-usdcx service) service-revenue) 
          (get revenue-usdcx service)),
        updated-at: block-height
      })
    )
    
    ;; Update global volume
    (if (is-eq token "sBTC")
      (var-set total-volume-sbtc (+ (var-get total-volume-sbtc) amount))
      (if (is-eq token "STX")
        (var-set total-volume-stx (+ (var-get total-volume-stx) amount))
        (var-set total-volume-usdcx (+ (var-get total-volume-usdcx) amount))
      )
    )
    
    (ok payment-id)
  )
)

;; Admin functions

(define-public (set-marketplace-fee (new-fee-bps uint))
  (begin
    (asserts! (is-eq tx-sender contract-owner) err-owner-only)
    (asserts! (<= new-fee-bps u1000) err-invalid-price) ;; Max 10% fee
    (var-set marketplace-fee-bps new-fee-bps)
    (ok true)
  )
)
