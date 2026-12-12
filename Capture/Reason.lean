namespace Capture

/-- A recorded campaign gift between a donor and a recipient.
    `date` is encoded as YYYYMMDD and `amount` is in dollars. -/
structure Gift where
  donor : String
  recipient : String
  date : Nat
  amount : Nat
  deriving Repr, DecidableEq

/-- Sum of `amount` for gifts matching `donor` and `recipient` with `g.date < cutoff`. -/
def totalBefore (xs : List Gift) (donor recipient : String) (cutoff : Nat) : Nat :=
  match xs with
  | [] => 0
  | g :: gs =>
      let rest := totalBefore gs donor recipient cutoff
      if g.donor == donor && g.recipient == recipient && g.date < cutoff then
        g.amount + rest
      else
        rest

/-- Adding a gift on or after `cutoff` does not change `totalBefore`. -/
theorem totalBefore_cons_of_ge
    (g : Gift) (xs : List Gift) (donor recipient : String) (cutoff : Nat)
    (h : cutoff ≤ g.date) :
    totalBefore (g :: xs) donor recipient cutoff = totalBefore xs donor recipient cutoff := by
  have hnot : ¬ g.date < cutoff := Nat.not_lt.mpr h
  simp [totalBefore, hnot]

/-!
## 欠决定性（Underdetermination）形式反例

下面的反例说明：仅凭“在投票日期之前存在正额捐款”这一可观测事实，
无法在逻辑上推出“该捐款对投票行为产生了因果影响”。

在两个可能世界 `worldInfluenced` 与 `worldIndependent` 中，
所有可观测记录（捐款列表 `gifts`、投票日期 `voteDate`、投票行为 `votedYes`）完全一致，
且在投票日之前确实存在正额捐款（`totalBefore > 0`），
但不可直接观测的因果影响标记 `influenced : Bool` 却截然相反。

请注意：这体现的是**证据对因果结论的欠决定性（underdetermination）**——
即仅靠时间先后与捐款记录本身不足以唯一确定是否存在影响；
它**既不构成对受捐者的“免责证明”（exoneration）**，
**也不是对现实政治中是否存在监管俘获的“实证检验”（empirical verification）**。
-/

/-- A minimal world combining observable records with an unobservable influence flag. -/
structure World where
  gifts : List Gift
  donor : String
  recipient : String
  voteDate : Nat
  votedYes : Bool
  influenced : Bool
  deriving Repr, DecidableEq

/-- The observable projection of a `World` (everything except `influenced`). -/
structure Observation where
  gifts : List Gift
  donor : String
  recipient : String
  voteDate : Nat
  votedYes : Bool
  deriving Repr, DecidableEq

def World.observe (w : World) : Observation :=
  { gifts := w.gifts
    donor := w.donor
    recipient := w.recipient
    voteDate := w.voteDate
    votedYes := w.votedYes }

def sampleGift : Gift :=
  { donor := "Acme PAC"
    recipient := "Rep. Lee"
    date := 20260110
    amount := 5000 }

def worldInfluenced : World :=
  { gifts := [sampleGift]
    donor := "Acme PAC"
    recipient := "Rep. Lee"
    voteDate := 20260201
    votedYes := true
    influenced := true }

def worldIndependent : World :=
  { gifts := [sampleGift]
    donor := "Acme PAC"
    recipient := "Rep. Lee"
    voteDate := 20260201
    votedYes := true
    influenced := false }

/-- Formal counterexample to "earlier positive donation implies influence":
    there exist two worlds with identical observations and positive prior donations,
    yet opposite `influenced` values. -/
theorem earlier_positive_gift_not_implies_influence :
    ¬ (∀ w : World,
        totalBefore w.gifts w.donor w.recipient w.voteDate > 0 →
        w.influenced = true) := by
  intro hall
  have hpos : totalBefore worldIndependent.gifts worldIndependent.donor
      worldIndependent.recipient worldIndependent.voteDate > 0 := by
    decide
  have htrue : worldIndependent.influenced = true := hall worldIndependent hpos
  have hfalse : worldIndependent.influenced = false := rfl
  rw [hfalse] at htrue
  contradiction

/-- Explicit witness pair showing identical observations with opposite `influenced` flags
    despite positive prior donations. -/
theorem underdetermination_witness :
    worldInfluenced.observe = worldIndependent.observe ∧
    totalBefore worldInfluenced.gifts worldInfluenced.donor
      worldInfluenced.recipient worldInfluenced.voteDate > 0 ∧
    worldInfluenced.influenced ≠ worldIndependent.influenced := by
  refine ⟨rfl, ?_, ?_⟩
  · decide
  · decide

end Capture
