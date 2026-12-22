"""Build and audit the static declaration browser. Use the same source cache as audit.py."""
from pathlib import Path
import json, re
from passages import paths
from lean_reader import declaration
from lean_reader.index import discover
M='leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/'
T='TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/'
L='leanprover/lean4/blob/v4.36.0/src/Init/'
A='AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/'
extra={
 'NativeSporadicReps':A+'Blueprint/NativeSporadicReps','MonsterModels':A+'Blueprint/MonsterModels',
 'StatedDefs':A+'Open/StatedDefs',
 'TCIndex':T+'Index', 'TCAssembly':T+'Assembly/LieType','TCSp':T+'Sporadic/Presentation',
 'LPrelude':L+'Prelude','LCore':L+'Core',
 'Groups':M+'Algebra/Group/Defs','FiniteDefs':M+'Basic/Finite/Defs',
 'BasicNontriv':M+'Basic/Nontrivial/Defs','DivInvMonoid':M+'Algebra/Group/DivInvMonoid',
 'TypeTags':M+'Algebra/Group/TypeTags/Basic','NumPrime':M+'Data/Nat/Prime/Defs',
 'MathCard':M+'SetTheory/Cardinal/Finite','EquivDefs':M+'Logic/Equiv/Defs',
 'MathCyclic':M+'GroupTheory/SpecificGroups/Cyclic'
}
# Include definitions outside the article excerpts and disambiguate common short names.
manual=[
 ('StatedDefs',12,16,'StatedLieTag','The Lie families in the Axiom catalogue, with a separate entry for the Tits group.'),
 ('StatedDefs',18,31,'StatedLieAdmissible','The conditions on n, p and f depend on the family. In the linear case the excluded pairs are (2, 2) and (2, 3).'),
 ('StatedDefs',70,86,'StatedClassicalModel','Classical groups described using their projective models.'),
 ('NativeSporadicReps',9,13,'nativeCarrier','Axiom chooses a concrete carrier for each sporadic name. Here .gmat selects a model for the Monster.'),
 ('MonsterModels',12,17,'MonsterModel','Four choices of a model for the Monster.'),
 ('MonsterModels',28,30,'selectCarrier','Only the Monster case uses the chosen model. The remaining names use the common carrier function.'),
 ('MonsterModels',19,23,'MonsterModel.Carrier','The underlying type for the chosen model of the Monster.'),
 ('NativeSporadic',152,178,'Carrier','Each sporadic name selects a specific type.'),
 ('NativeSporadic',183,184,'SporadicRep','A group has a sporadic representative if it is isomorphic to one of these carriers.'),
 ('M11',20,21,'m11a','The first generator as an element of the Mathieu group.'),
 ('M11',23,24,'m11b','The second generator as an element of the Mathieu group.'),

 ('TauStatement',54,64,'ClassificationStatement','Every finite simple group is isomorphic to a group on the list. The next lemma unfolds this proposition.'),
 ('TauStatement',41,48,'CFSGIndex.Group','Selects the carrier of the group named by an index. The following instance equips it with its group structure.'),
 ('TauStatement',68,70,'ClassificationStatement.of_universe','Transfers the theorem from one universe of types to another.'),
 ('TCIndex',1463,1468,'CFSGIndex','An index for one of four constructions. The cyclic and alternating cases carry proofs of their numerical restrictions.'),
 ('TCIndex',1444,1451,'SporadicName','The enumeration of 26 sporadic names.'),
 ('TCIndex',815,815,'ValidLieTypeIndex','A Lie type index together with a proof that it satisfies the range and representative conditions.'),
 ('TCIndex',99,117,'LieTypeIndex','The parameters of the Lie type constructions. The Tits group has its own constructor here.'),
 ('TCIndex',181,182,'LieTypeIndex.Valid','The parameter is in range and is a preferred representative.'),
 ('TCIndex',71,78,'PrimePower','A prime base raised to a positive exponent.'),
 ('TCAssembly',258,258,'ValidLieTypeIndex.Group','The carrier attached to a valid Lie type index.'),
 ('TCSp',180,180,'SporadicName.Group','The group given by the presentation for this sporadic name.'),
 ('Groups',33,34,'Group','A group has multiplication, an identity and inverses. Lean inherits the operations and monoid laws and adds the inverse law here.'),
 ('DivInvMonoid',145,156,'DivInvMonoid','A monoid with inversion, division and integer powers. The group axiom is added separately.'),
 ('FiniteDefs',101,102,'Finite','A type is finite if it can be put in bijection with Fin n for some natural number n.'),
 ('MathSimple',37,39,'IsSimpleGroup','The group has more than one element. Each normal subgroup is either the identity subgroup or the whole group.'),
 ('BasicNontriv',28,30,'Nontrivial','There exist two distinct elements.'),
 ('GroupSub',296,298,'Subgroup','A subset containing the identity and closed under multiplication and inverses.'),
 ('GroupSub',601,603,'Subgroup.Normal','Conjugating any member by any group element keeps it in the subgroup.'),
 ('Centralizer',31,37,'Subgroup.centralizer','The subgroup of elements commuting with every member of a set.'),
 ('GroupSub',658,666,'Subgroup.normalizer','The subgroup of elements whose conjugation preserves the set.'),
 ('PowerOrder',179,180,'orderOf','The least positive exponent that gives the identity, or zero if no such exponent exists.'),
 ('GIndex',55,56,'Subgroup.index','The number of cosets of a subgroup, with zero used for infinite index.'),
 ('LPrelude',839,841,'Nonempty','The type has at least one inhabitant. Applied to an isomorphism type, it asserts that an isomorphism exists.'),
 ('LPrelude',2456,2468,'Fin','The type of natural numbers strictly smaller than n.'),
 ('LPrelude',1357,1371,'Nat','Natural numbers, built from zero and the successor operation.'),
 ('LCore',336,339,'Exists','An existential claim has a witness and a proof that the witness satisfies the predicate.'),
 ('MulEquiv',73,82,'MulEquiv','A bijection preserving multiplication. Lean writes M ≃* N for the type of these maps.'),
 ('EquivDefs',65,75,'Equiv','A map with a two-sided inverse, written α ≃ β.'),
 ('TypeTags',43,43,'Multiplicative','Keeps the same elements and lets addition be written as multiplication.'),
 ('TypeTags',88,88,'Multiplicative.toAdd','The equivalence from the multiplicatively written type to the original type.'),
 ('NumPrime',41,42,'Nat.Prime','A natural number at least two whose only positive divisors are one and itself.'),
 ('MathCard',39,40,'Nat.card','The cardinality as a natural number. This convention gives zero for an infinite type.'),
 ('MathCard',93,94,'Nat.card_congr','Equivalent types have the same cardinality.'),
 ('MathCard',251,254,'Nat.card_zmod','The number of residue classes modulo n is n. At zero, ZMod 0 is infinite and Nat.card returns zero.'),
 ('MathCyclic',161,166,'isSimpleGroup_of_prime_card','A group of prime order is simple. Each subgroup has order one or the full group order.'),
 ('ZDefs',138,140,'ZMod','Residues modulo n. For a positive modulus, the representatives run from 0 to n − 1.'),
 ('AltGroup',72,73,'alternatingGroup','The kernel of the sign homomorphism, consisting of even permutations.'),
 ('AltSimple',200,206,'alternatingGroup.isSimpleGroup','The alternating group is simple on a finite set of at least five letters.'),
 ('NativeSporadic',29,31,'NativeSporadic.M11','The Mathieu group on eleven letters, defined by its generators.'),
 ('InCatalog',10,10,'InCatalog','There is an index for a group isomorphic to the given group.'),
 ('Reduction',81,98,'classification','The induction argument uses nine inputs to prove membership in a catalogue.'),
 ('Statement',4923,4936,'classification_finite_simple_groups','Axiom supplies the catalogue and the nine inputs to the classification argument.'),
 ('Reduction',10,10,'GroupProp','A predicate on groups in Type.'),
 ('Reduction',14,14,'KProper','The catalogue hypothesis on nonabelian simple quotients of proper subgroups.'),
 ('Defs',15,18,'IsSubnormal','Subnormality is built from a chain of normal inclusions.'),
 ('MathSimple',56,58,'Subgroup.Normal.eq_bot_or_eq_top','In a simple group, a normal subgroup is trivial or the whole group.')
]
for start,end,key in [(16,17,'OddOrderStatement'),(19,20,'AbelianStatement'),(22,24,'DisconnectedStatement'),(26,28,'LowTwoRankStatement'),(30,32,'DichotomyStatement'),(34,36,'ComponentStatement'),(38,40,'QuasithinStatement'),(42,44,'RankThreeStatement'),(46,48,'LargeEvenStatement')]:
    manual.append(('Reduction',start,end,key,'One of the nine hypotheses used in the classification argument.'))
for start,end,key in [(12,13,'IsElemAbelian'),(15,16,'pRank'),(18,18,'twoRank'),(20,21,'IsTwoLocal'),(23,24,'IsMaxTwoLocalSubgroup'),(26,27,'pCoreOf'),(29,30,'relPPrimeCore'),(32,34,'IsCharTwoType'),(36,37,'evenRank')]:
    meaning={
      'twoRank':'The greatest number of independent commuting involutions in G.',
      'pRank':'The largest rank of an elementary abelian subgroup of H at the prime p.',
      'IsElemAbelian':'All elements commute and raising any element to the power p gives the identity.',
      'evenRank':'The supremum of the odd-prime ranks of the 2-local subgroups.',
      'IsTwoLocal':'The normalizer of a nonidentity subgroup whose order is a power of two.'
    }
    manual.append(('LocalVocabulary',start,end,key,meaning.get(key,'')))
aliases={
 'CFSG.Assembly.LowTwoRank.StatedLieTag':'StatedLieTag','CFSG.Assembly.LowTwoRank.StatedLieAdmissible':'StatedLieAdmissible',
 'CFSG.LieType.Catalog.exists_lieModel_finite_simple':'exists_lieModel_finite_simple',
 'NativeSporadic.SporadicRep':'SporadicRep','m.Carrier':'MonsterModel.Carrier',
 'CFSG.Blueprint.OddLieType':'OddLieType','CFSG.Assembly.KProper':'KProper',
 'Normal':'Subgroup.Normal','CFSG.Assembly.KProperNonab':'KProperNonab',
 'CFSG.Blueprint.NativeSporadic.nativeCarrier':'nativeCarrier',

 'TauCeti.SporadicName':'SporadicName','CFSG.Blueprint.LieModel':'LieModel',
 'CFSG.Blueprint.Catalog':'Catalog','CFSG.Assembly.InCatalog':'InCatalog',
 'i.Group':'CFSGIndex.Group','index.Group':'ValidLieTypeIndex.Group','name.Group':'SporadicName.Group',
 '≃*':'MulEquiv','≃':'Equiv','∃':'Exists','ℕ':'Nat','p.Prime':'Nat.Prime',
 'd.Valid':'LieTypeIndex.Valid','H.Normal':'Subgroup.Normal','N.Normal':'Subgroup.Normal',
 'H.index':'Subgroup.index','centralizer':'Subgroup.centralizer','normalizer':'Subgroup.normalizer',
 'TauCeti.ClassificationStatement':'ClassificationStatement','TauCeti.CFSGIndex':'CFSGIndex',
 'TauCeti.ClassificationStatement.of_universe':'ClassificationStatement.of_universe',
 'TauCeti.classificationStatement_iff.2':'classificationStatement_iff',
 'Assembly.InCatalog':'InCatalog','Assembly.classification':'classification',
 'CFSG.FeitThompson.isSolvable_of_odd_natCard':'isSolvable_of_odd_natCard',
 'CFSG.classification_finite_simple_groups':'classification_finite_simple_groups',
 'KCore.KProperNonab':'KProperNonab','Blueprint.Catalog':'Catalog','Blueprint.LieModel':'LieModel',
 'Sporadic.Mathieu.fam_m11_simplicity':'fam_m11_simplicity',
 'CFSG.Milestones.odd_order_solvable':'_root_.CFSG.Milestones.odd_order_solvable',
 '.cyclic':'CFSGIndex','.alternating':'CFSGIndex','.lie':'CFSGIndex','.sporadic':'CFSGIndex'
}
for k in ['abelian_simple','disconnected_involution_graph','low_two_rank','component_dichotomy','component_type','quasithin','rank_three_even','large_even']:
    aliases['Assembly.'+k]=k

def sources():
    files={name:'https://github.com/'+path+'.lean' for name,path in extra.items()}
    for u in json.loads(Path('extracts.json').read_text()):
        url=u.split('#')[0]
        name=url.split('/')[-1][:-5]
        if '/mathlib4/' in url:name=paths.get(url,'MathSimple')
        elif name=='Classification':name='TauStatement' if 'TauCetiProject' in url else 'classification'
        else:name={'Solution':'proof','CTU_KProper_simple_unbalanced_recognition':'ctu'}.get(name,name)
        assert files.setdefault(name,url)==url
    return files

def build(folder):
    files=sources()
    raw={base:(folder/(name+'.lean')).read_text() for name,base in files.items()}
    symbols=discover(raw,json.loads(Path('extracts.json').read_text()),
        skip={'card','index','Normal','M11','isSimpleGroup','Equivalent','map_mul','classificationStatement_iff'})
    def add(stem,a,b,name,hint):
        base=files[stem]
        entry=declaration(raw[base],base+f'#L{a}-L{b}',hint)
        assert name.split('.')[-1] in entry['code'].splitlines()[0],(stem,name)
        symbols[name]=entry
    for entry in manual:add(*entry)
    add('TauStatement',60,64,'classificationStatement_iff','Unfolding the statement gives the quantified proposition.')
    assert set(aliases.values())<=symbols.keys(),set(aliases.values())-symbols.keys()
    return {'symbols':symbols,'aliases':aliases}

if __name__=='__main__':
    import sys
    Path('definitions.json').write_text(json.dumps(build(Path(sys.argv[1])),indent=1,ensure_ascii=False)+'\n')
