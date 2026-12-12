/-!
## Reading of TRACE Act section 2(f)(5)

Assume the item already qualifies as a foundation model, agent or tool.
FEOC means foreign entity of concern. Either direct provision or development
by a FEOC, or derivation from its foundation model, satisfies origin.
Derivation is an input. Only foundation models require the additional
threshold, designation or declared-use test. This reading treats designation
as subject to the origin requirement. Platform scope affects the registration
duty independently. The model assumes a proposed upload or download.
-/
namespace Capture.Trace

structure Substance where
  isFoundation : Bool
  providedOrDevelopedByFEOC : Bool
  derivedFromFEOCFoundation : Bool
  overOrAtParameterThreshold : Bool
  designated : Bool
  uploaderDeclaresCoveredUse : Bool
  inScopePlatform : Bool
  deriving Repr, DecidableEq

def origin (s : Substance) : Prop :=
  s.providedOrDevelopedByFEOC = true ∨ s.derivedFromFEOCFoundation = true

def parameterRequirement (s : Substance) : Prop :=
  s.overOrAtParameterThreshold = true ∨
    s.designated = true ∨
    s.uploaderDeclaresCoveredUse = true

def parameterGate (s : Substance) : Prop :=
  s.isFoundation = true → parameterRequirement s

def covered (s : Substance) : Prop :=
  origin s ∧ parameterGate s

def registrationDuty (s : Substance) : Prop :=
  covered s ∧ s.inScopePlatform = true

theorem agent_gate_vacuous (s : Substance) (hagent : s.isFoundation = false) :
    parameterGate s := by
  intro hfoundation
  rw [hagent] at hfoundation
  exact absurd hfoundation (by decide)


theorem designated_without_origin_not_covered (s : Substance)
    (_hdesignated : s.designated = true) (horigin : ¬ origin s) : ¬ covered s :=
  fun hc => horigin hc.1

theorem derived_foundation_at_threshold_covered (s : Substance)
    (_hfoundation : s.isFoundation = true)
    (hderived : s.derivedFromFEOCFoundation = true)
    (hthreshold : s.overOrAtParameterThreshold = true) : covered s :=
  ⟨Or.inr hderived, fun _ => Or.inl hthreshold⟩

theorem foreign_agent_covered_without_parameters (s : Substance)
    (hagent : s.isFoundation = false)
    (hprovided : s.providedOrDevelopedByFEOC = true) : covered s :=
  ⟨Or.inl hprovided, agent_gate_vacuous s hagent⟩

theorem out_of_scope_platform_no_duty (s : Substance)
    (hplatform : s.inScopePlatform = false) : ¬ registrationDuty s := by
  intro hduty
  have hin : s.inScopePlatform = true := hduty.2
  rw [hplatform] at hin
  exact absurd hin (by decide)

end Capture.Trace
