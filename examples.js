// These examples deliberately use only the public stable Mathlib project.
// The pinned TauCeti and CFSG source stays in the reading pane.
function liveExample(topic,name,source) {
 const examples=[
  ['statement simple realization induction cases smaller', 'IsSimpleGroup Subgroup.Normal Group',
   'example (G : Type) [Group G] [IsSimpleGroup G]\n    (H : Subgroup G) [H.Normal] :\n    H = ⊥ ∨ H = ⊤ :=\n  IsSimpleGroup.eq_bot_or_eq_top_of_normal H'],
  ['cyclic residues generates primeonly abelian','ZMod Nat.Prime isSimpleGroup_of_prime_card',
   'example : Nat.Prime 7 := by decide\nexample : (6 : ZMod 7) + 1 = 0 := by decide'],
  ['alternating altdef altcount altsimple','alternatingGroup Equiv.Perm alternatingGroup.isSimpleGroup',
   'example : Nat.factorial 5 / 2 = 60 := by decide'],
  ['lie galois linear tags','Matrix.ProjectiveSpecialLinearGroup Fin ZMod',
   'example : (2^3 - 1) * (2^3 - 2) * (2^3 - 4 : ℕ) = 168 := by decide'],
  ['sporadic m11 mgen msimple mathieus monster','Equiv.Perm Subgroup.closure orderOf',
   'example : 11 * 10 * 9 * 8 = 7920 := by decide'],
  ['graph disconnected tutte cage','SimpleGraph SimpleGraph.Adj Fin',
   'example : 126 * 3 / 2 = 189 := by decide'],
  ['involution ordinal odd evenorder hall hallnecessity','orderOf Even Odd',
   'example : Even 60 := ⟨30, rfl⟩'],
  ['muliso','MulEquiv Equiv Nonempty','example (G : Type) [Group G] : G ≃* G :=\n  MulEquiv.refl G'],
  ['smallaction lagrange classsize index stabilizer','Subgroup.index Subgroup.card_subgroup_dvd_card Nat.card',
   'example (G : Type) [Group G] (H : Subgroup G) :\n    Nat.card H ∣ Nat.card G :=\n  Subgroup.card_subgroup_dvd_card H'],
  ['central center conjugacy normal abeliannormal commutes local unbalanced','Subgroup.Normal Subgroup.centralizer Subgroup.normalizer',
   'example (G : Type) [CommGroup G] (H : Subgroup G) :\n    H.Normal := by infer_instance'],
  ['qt two_rank evenrank chartwo lowrank jordan','Subgroup Subgroup.Normal IsSimpleGroup',
   'example (G : Type) [Group G] : (⊤ : Subgroup G).Normal := by infer_instance']
 ]
 const [_,terms,proof]=examples.find(([keys])=>keys.split(' ').includes(topic)) || examples[0]
 let names=terms.split(' ')
 if (name && /\/(?:mathlib4|lean4)\/blob\//.test(source)) {
   const direct='IsSimpleGroup ZMod Group DivInvMonoid Finite Nontrivial Subgroup Subgroup.Normal Subgroup.centralizer Subgroup.normalizer orderOf Subgroup.index Nonempty Fin Nat Exists Equiv Multiplicative Nat.Prime Nat.card MulEquiv alternatingGroup IsLinearMap'.split(' ')
   if (direct.includes(name)) names=[name,...names.filter(t=>t!==name)].slice(0,3)
 }
 return 'import Mathlib\n\n'+names.map(k=>'#print '+k).join('\n')+'\n\n'+proof+'\n'
}
