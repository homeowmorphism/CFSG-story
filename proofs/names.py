"""Hand-reviewed expansions in the story's selected passages.
Always use an elaborated global name in preference to these spellings.
"""
ALIASES = {
 'let':'Lean.Parser.Term.let', 'match':'Lean.Parser.Term.match','where':'Lean.Parser.Command.structure',
 'def':'Lean.Parser.Command.definition', 'class':'Lean.Parser.Command.classTk',
 'by':'Lean.Parser.Term.byTactic','rw':'Lean.Parser.Tactic.rwSeq','fun':'Lean.Parser.Term.fun',
 'have':'Lean.Parser.Tactic.tacticHave__','with':'Lean.Parser.Tactic.inductionAlts',
 'only':'Lean.Parser.Tactic.simp','at':'Lean.Parser.Tactic.location','Type':'Lean.Parser.Term.type',
 'Type*':'Lean.Parser.Term.type','Prop':'Lean.Parser.Term.prop','Sort':'Lean.Parser.Term.sort',
 '∀':'Lean.Parser.Term.forall','ext':'Lean.Elab.Tactic.Ext.ext','using':'Lean.Parser.Tactic.simpaArgsRest',
 'to_additive':'Mathlib.Tactic.ToAdditive.to_additive','simp_rw':'Mathlib.Tactic.tacticSimp_rw___',
 'Perm':'Equiv.Perm','sign':'Equiv.Perm.sign','sign.ker':'MonoidHom.ker',
 'sign.mem_ker':'MonoidHom.mem_ker','LeftInverse':'Function.LeftInverse','RightInverse':'Function.RightInverse',
 'Ne':'Ne','_root_.nontrivial_iff':'nontrivial_iff','H.subtype':'Subgroup.subtype',
 'H.eq_bot_or_eq_top_of_prime_card':'Subgroup.eq_bot_or_eq_top_of_prime_card',
 'hp.ne_zero':'Nat.Prime.ne_zero', 'hp.odd_of_ne_two':'Nat.Prime.odd_of_ne_two',
 'Nat.not_even_iff_odd.mp':'Nat.not_even_iff_odd','even_iff_two_dvd.mp':'even_iff_two_dvd',
 'Fintype.card_pos_iff.mpr':'Fintype.card_pos_iff','Finite.one_lt_card_iff_nontrivial.mp':'Finite.one_lt_card_iff_nontrivial',
 'eq_mul_inv_iff_mul_eq.mp':'eq_mul_inv_iff_mul_eq','card_perm':'Fintype.card_perm',
 'two_mul_card_alternatingGroup.trans':'two_mul_card_alternatingGroup',
 'SetLike.ext\'_iff.trans':"SetLike.ext'_iff",'n.succ':'Nat.succ','card_zmod':'Nat.card_zmod',
 'card_congr':'Nat.card_congr', 'center':'Subgroup.center', 'mem_set_normalizer_iff':'Subgroup.mem_set_normalizer_iff',
 'card_mul_index':'Subgroup.card_mul_index', 'card_eq_iff_eq_top':'Subgroup.card_eq_iff_eq_top',
 'eq_bot_iff_card':'Subgroup.eq_bot_iff_card','toNat':'Cardinal.toNat',
 'D.pX.Prime':'Nat.Prime','D.pY.Prime':'Nat.Prime','D.pXY.Prime':'Nat.Prime','D.sizes.prod':'List.prod',
 'col.isValid':'SimpleGraph.Coloring.valid','c.length':'SimpleGraph.Walk.length','c.IsCycle':'SimpleGraph.Walk.IsCycle',
 '.charpoly':'Matrix.charpoly', '.factorial':'Nat.factorial', '.ncard':'Set.ncard',
 '.Connected':'SimpleGraph.Connected','.Preconnected':'SimpleGraph.Preconnected','.Reachable':'SimpleGraph.Reachable',
 '.connectedComponentMk':'SimpleGraph.connectedComponentMk', '.inr':'Or.inr', '.inl':'Or.inl',
 '.Normal':'Subgroup.Normal','.Prime':'Nat.Prime','.index':'Subgroup.index','.toEquiv':'MulEquiv.toEquiv',
 '∧':'And','∨':'Or','↔':'Iff','≠':'Ne','¬':'Not','=':'Eq','∈':'Membership.mem','≤':'LE.le','<':'LT.lt',
 '⊥':'Bot.bot','⊤':'Top.top','ℤ':'Int','∣':'Dvd.dvd','*':'HMul.hMul','+':'HAdd.hAdd','^':'HPow.hPow',
 '⁻¹':'Inv.inv','→':'Lean.Parser.Term.arrow','≥':'GE.ge', '∃!':'ExistsUnique',
 'CFSG.oddCore':'oddCore','Assembly.section_induction':'section_induction',
 'Assembly.LowTwoRank.StatedLieAdmissible':'StatedLieAdmissible',
 'Assembly.LowTwoRank.StatedLieTag':'StatedLieTag','TauCeti.classificationStatement_iff':'classificationStatement_iff',
 'cls_k_proper_simple_classification':'_root_.CFSG.Milestones.cls_k_proper_simple_classification',
}
for command in 'abbrev theorem structure inductive section instance protected noncomputable variable open extends'.split():
    ALIASES[command]='Lean.Parser.Command.'+command
for tactic in 'simp simpa rwa cases intro intros exact refine apply classical rcases obtain subst induction change show'.split():
    ALIASES[tactic]='Lean.Parser.Tactic.'+tactic
for name in 'IsFixedPt IsPretransitive IsPreprimitive IsMultiplyPretransitive orbit orbit_eq_univ orbitProdStabilizerEquivGroup stabilizer stabilizer_subgroupOf isPreprimitive_of_is_two_pretransitive isPretransitive_of_is_two_pretransitive is_two_pretransitive_iff exists_smul_eq_two'.split():
    ALIASES[name]='MulAction.'+name
for name in 'minimalPeriod minimalPeriod_eq_prime_iff'.split():
    ALIASES[name]='Function.'+name
for v in ('G','T','cage'):
    for field in ('Walk','degree','Connected','Coloring','adjMatrix','Adj'):
        ALIASES[v+'.'+field]='SimpleGraph.'+field
for v in ('H','L','N'):
    ALIASES[v+'.subgroupOf']='Subgroup.subgroupOf'
for name in 'Equivalent Equivalent.snoc eq_of_head_eq_head_of_last_eq_last_of_length_eq_zero eq_snoc_eraseLast exists_last_eq_snoc_equivalent head_le_of_mem isMaximal_eraseLast_last last_mem length_pos_of_head_eq_head_of_last_eq_last_of_length_pos'.split():
    ALIASES[name]='CompositionSeries.'+name
for v in ('s₁','s₂'):
    for field in ('head','last','length','eraseLast','head_eraseLast'):
        ALIASES[v+'.'+field]='CompositionSeries.'+field
ALIASES.update({
 'ℝ':'Real','IsFixedPt':'Function.IsFixedPt','sSup':'SupSet.sSup','ofAdd.symm':'Multiplicative.ofAdd',
 '.ne_zero':'Nat.Prime.ne_zero','.one_lt':'Nat.Prime.one_lt','.symm':'Eq.symm','.symm.trans':'Eq.trans',
 '.map':'Subgroup.map','.pow':'Odd.pow','.carrier':'ConjClasses.carrier','carrier':'ConjClasses.carrier',
 'hconn.preconnected':'SimpleGraph.Connected.preconnected','s₂.eraseLast.last':'RelSeries.last',
 'h.toNontrivial':'IsSimpleGroup.toNontrivial','hteq.trans':'CompositionSeries.Equivalent.trans',
 'htl.trans':'Eq.trans','hb.symm':'Eq.symm','hg.symm':'Eq.symm','hle.symm':'Eq.symm','ht.symm':'Eq.symm',
 'g0.symm':'Eq.symm','g1.symm':'Eq.symm','last_mem':'RelSeries.last_mem','refl':'Eq.refl',
 'toFun':'Equiv.toFun','invFun':'Equiv.invFun','right_inv':'Equiv.right_inv','left_inv':'Equiv.left_inv',
 'one_mem\'':"Submonoid.one_mem'",'inv_mem\'':"Subgroup.inv_mem'",'mul_mem\'':"Subsemigroup.mul_mem'",
 'div':'Div.div','lemma':'Lean.Parser.Command.theorem','mulEquivOfPrimeCardEq':'mulEquivOfPrimeCardEq',
 'conv_rhs':'Lean.Parser.Tactic.convRhs','calc':'Lean.Parser.Tactic.calc','from':'Lean.Parser.Term.show',
 'omega':'Lean.Parser.Tactic.omega','right':'Lean.Parser.Tactic.right','first':'Lean.Parser.Tactic.first',
 'deriving':'Lean.Parser.Command.deriving','generalizing':'Lean.Parser.Tactic.generalizingVars',
 'decide':'Lean.Parser.Tactic.decide','suffices':'Lean.Parser.Tactic.suffices','swap':'Lean.Parser.Tactic.swap',
 'infer_instance':'Lean.Parser.Tactic.inferInstance','in':'Lean.Parser.Command.in',
 'zero':'Nat.zero','succ':'Nat.succ','val':'Fin.val','isLt':'Fin.isLt',
 's.presentation.Group':'GroupPresentation.Group'
})
for v in ('s₁','s₂'):
    for field in ('head','last','length','eraseLast','head_eraseLast'):
        ALIASES[v+'.'+field]='RelSeries.'+field
for f in ("zpow","zpow_zero'","zpow_succ'","zpow_neg'"):
    ALIASES[f]='DivInvMonoid.'+f

ALIASES.update({'suffices':'Lean.Parser.Tactic.tacticSuffices_', 'infer_instance':'Lean.Parser.Tactic.tacticInfer_instance',
                'infixl':'Lean.Parser.Command.infixl','type_of':'Lean.Parser.Term.typeOf','exists_smul_eq_two':'exists_smul_eq_two'})


def with_destinations(index):
    """Assemble the pinned records once per build. The browser loads them on first use."""
    import json
    from pathlib import Path
    folder = Path(__file__).parent
    def read(name):
        return json.loads((folder / (name+'.json')).read_text())
    links = read('locations')
    signatures = read('signatures')
    assert set(links) == set(signatures)
    for url, rows in read('project').items():
        for key, line, excerpt in rows:
            target = f'{url}#L{line}'
            if key in links and target != links[key]:
                raise ValueError(f'Conflicting destinations for {key}')
            links[key] = target
            signatures[key] = excerpt
    # Scoped aliases stay with the paper. Other readers can supply different
    # constructors or notation without patching the shared renderer.
    spellings = dict(ALIASES)
    spellings['→ₙ*'] = 'MulHom'
    for prefix in ('SporadicName.', 'MonsterModel.', 'StatedLieTag.'):
        for name in links:
            if name.startswith(prefix):
                spellings['.'+name[len(prefix):]] = name
    for name in ('Sporadic.B.fam_b_simplicity', 'Sporadic.Fi22.isSimpleGroup_Fi22',
                 'Sporadic.Fi23.isSimpleGroup_Fi23', 'Sporadic.Fi24.isSimpleGroup_Fi24prime',
                 'fam_th_simplicity'):
        spellings[name+'.toNontrivial'] = name
    files = {url.split('#')[0] for url in read('project')}
    files.update(entry['source'].split('#')[0] for entry in index['symbols'].values())
    overrides = {}
    # Keep the generated asset hash stable across Python processes.
    for file in sorted(files):
        specific = {}
        if file.endswith('/Algebra/Group/Subgroup/Defs.lean'):
            specific.update(carrier='Subsemigroup.carrier', conj_mem='Subgroup.Normal.conj_mem')
        if file.endswith('/Cardinal/Finite.lean'):
            specific['mk'] = 'Cardinal.mk'
        if file.endswith('/NativeSporadic.lean'):
            specific.update(B='NativeSporadic.B', M='NativeSporadic.M')
        if file.endswith('/MonsterModels.lean'):
            specific['M']='SporadicName.M'
        if file.endswith('/Catalog/Existence.lean'):
            specific.update({n.split('.',1)[1]:n for n in links if n.startswith('StatedLieTag.')})
        if specific:
            overrides[file] = specific
    from proofs.binders import scopes
    index.update(bindings=scopes(), overrides=overrides, locations=links, signatures=signatures, spellings={
        k:v for k,v in spellings.items() if v in index['symbols'] or v in links})
    return index
