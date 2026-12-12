/-
  TRACE 草案 2(f)(5) 的文本解读形式化：受涵盖（covered）与登记义务。

  本条只回答“某技术实体是否落入 2(f)(5) 的受涵盖范围，以及是否因此负有登记义务”，
  不对系统安全性、合法性或政策优劣作任何判断。

  解读假设（均来自条文文本，不额外扩张）：
  1. 讨论对象已是一个“已定义的基础模型/智能体/工具”（defined foundation/agent/tool）；
     实体是否属于该范畴本身不在本条判定之内。
  2. “provided or developed by a FEOC”与“derived from a FEOC foundation model”
     构成来源要件，二者取包含性或（inclusive or）。
  3. “derived from”按文本取派生关系，不进一步限定派生程度或技术路径。
  4. 参数/指定/声明要件仅对“基础模型”适用；对非基础模型的智能体或工具，
     条文以“else true”使其免于该要件，故其门槛条件恒真。
  5. 平台范围（inScopePlatform）是独立要件，只影响登记义务，不改变受涵盖判定。
-/

namespace Capture.Trace

/-- 2(f)(5) 判定所涉的技术实体及其可判定属性。
    所有字段均为 `Bool`，仅表示条文事实是否成立，不承载评价。 -/
structure Substance where
  /-- 是否为“基础模型”；为 `false` 时表示基础模型之外的智能体/工具。 -/
  isFoundation : Bool
  /-- 是否由外国相关实体（FEOC）提供或开发。 -/
  providedOrDevelopedByFEOC : Bool
  /-- 是否派生自 FEOC 的基础模型。 -/
  derivedFromFEOCFoundation : Bool
  /-- 是否达到或在参数阈值之上。 -/
  overOrAtParameterThreshold : Bool
  /-- 是否被主管机关指定。 -/
  designated : Bool
  /-- 上传者是否声明其用于受涵盖用途。 -/
  uploaderDeclaresCoveredUse : Bool
  /-- 部署平台是否落在本条规定的范围内。 -/
  inScopePlatform : Bool
  deriving Repr, DecidableEq

/-- 来源要件：由 FEOC 提供/开发，或派生自 FEOC 基础模型。 -/
def origin (s : Substance) : Prop :=
  s.providedOrDevelopedByFEOC = true ∨ s.derivedFromFEOCFoundation = true

/-- 参数要件：达到阈值，或被指定，或上传者声明受涵盖用途（三者任一）。 -/
def parameterRequirement (s : Substance) : Prop :=
  s.overOrAtParameterThreshold = true ∨
    s.designated = true ∨
    s.uploaderDeclaresCoveredUse = true

/-- 条件门槛：若为基础模型，须满足参数要件；否则（智能体/工具）无此要求。 -/
def parameterGate (s : Substance) : Prop :=
  s.isFoundation = true → parameterRequirement s

/-- 2(f)(5) 的“受涵盖”：来源要件与条件门槛同时成立。 -/
def covered (s : Substance) : Prop :=
  origin s ∧ parameterGate s

/-- 登记义务：既受涵盖，又落在本条的平台范围内。 -/
def registrationDuty (s : Substance) : Prop :=
  covered s ∧ s.inScopePlatform = true

/-- 解释性引理：非基础模型的实体，其条件门槛恒真（条文的“else true”）。 -/
theorem agent_gate_vacuous (s : Substance) (hagent : s.isFoundation = false) :
    parameterGate s := by
  intro hfoundation
  rw [hagent] at hfoundation
  exact absurd hfoundation (by decide)

/-! ### 四个可判定结论 -/

/-- 结论一：没有 FEOC 来源的实体，即便被主管机关指定，也不受涵盖。 -/
theorem designated_without_origin_not_covered (s : Substance)
    (_hdesignated : s.designated = true) (horigin : ¬ origin s) : ¬ covered s :=
  fun hc => horigin hc.1

/-- 结论二：派生自 FEOC 基础模型、且达到参数阈值的基础模型受涵盖。 -/
theorem derived_foundation_at_threshold_covered (s : Substance)
    (_hfoundation : s.isFoundation = true)
    (hderived : s.derivedFromFEOCFoundation = true)
    (hthreshold : s.overOrAtParameterThreshold = true) : covered s :=
  ⟨Or.inr hderived, fun _ => Or.inl hthreshold⟩

/-- 结论三：由 FEOC 提供/开发的非基础模型智能体，不适用参数要件，仍可受涵盖。 -/
theorem foreign_agent_covered_without_parameters (s : Substance)
    (hagent : s.isFoundation = false)
    (hprovided : s.providedOrDevelopedByFEOC = true) : covered s :=
  ⟨Or.inl hprovided, agent_gate_vacuous s hagent⟩

/-- 结论四：平台范围外者不负登记义务（无论其是否受涵盖）。 -/
theorem out_of_scope_platform_no_duty (s : Substance)
    (hplatform : s.inScopePlatform = false) : ¬ registrationDuty s := by
  intro hduty
  have hin : s.inScopePlatform = true := hduty.2
  rw [hplatform] at hin
  exact absurd hin (by decide)

end Capture.Trace
