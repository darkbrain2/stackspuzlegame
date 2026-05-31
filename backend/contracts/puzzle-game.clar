;; Puzzle Game Smart Contract
;; A game where users solve hashes to earn points and claim puzzles.

(define-constant contract-owner tx-sender)
(define-constant err-owner-only (err u100))
(define-constant err-puzzle-not-found (err u101))
(define-constant err-already-solved (err u102))
(define-constant err-incorrect-solution (err u103))

;; Data maps
(define-map puzzles 
    uint 
    { 
        target-hash: (buff 32), 
        reward: uint, 
        solved: bool, 
        solver: (optional principal) 
    }
)

(define-map user-points principal uint)
(define-data-var puzzle-count uint u0)

;; Read-only functions
(define-read-only (get-puzzle (puzzle-id uint))
    (map-get? puzzles puzzle-id)
)

(define-read-only (get-user-points (user principal))
    (default-to u0 (map-get? user-points user))
)

(define-read-only (get-puzzle-count)
    (var-get puzzle-count)
)

;; Administrative functions
(define-public (add-puzzle (target-hash (buff 32)) (reward uint))
    (let ((new-id (+ (var-get puzzle-count) u1)))
        (asserts! (is-eq tx-sender contract-owner) err-owner-only)
        (map-set puzzles new-id {
            target-hash: target-hash,
            reward: reward,
            solved: false,
            solver: none
        })
        (var-set puzzle-count new-id)
        (ok new-id)
    )
)

;; Gameplay functions
(define-public (solve-puzzle (puzzle-id uint) (solution (buff 64)))
    (let (
        (puzzle (unwrap! (map-get? puzzles puzzle-id) err-puzzle-not-found))
        (solution-hash (sha256 solution))
        (current-points (get-user-points tx-sender))
    )
        (asserts! (not (get solved puzzle)) err-already-solved)
        (asserts! (is-eq solution-hash (get target-hash puzzle)) err-incorrect-solution)
        
        ;; Mark puzzle as solved
        (map-set puzzles puzzle-id (merge puzzle {
            solved: true,
            solver: (some tx-sender)
        }))
        
        ;; Award points
        (map-set user-points tx-sender (+ current-points (get reward puzzle)))
        
        (ok true)
    )
)
