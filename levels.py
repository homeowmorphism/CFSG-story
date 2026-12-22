"""Conjugacy classes distinguish the nonabelian examples."""
def calculation(k):
    if k=='cyclic':return ''  # Lagrange alone settles prime order.
    name={'alternating':'A₅','lie':'GL₃(𝔽₂)','sporadic':'M₁₁'}[k]
    how={'alternating':'the five-cycle and the double swap used in the drawing','lie':'the coordinate cycle and shear on the seven nonzero vectors','sporadic':'the ATLAS permutations a and b'}[k]
    argument={
       'alternating':'{{altsimple|The proof for ~all degrees from five onward~ uses a different argument.}}',
       'lie':'{{lie|The general ~Lie type construction~ also gives simplicity for admissible parameters.}}',
       'sporadic':'{{msimple|Axiom proves ~simplicity of M₁₁~ from its permutation data.}}'
    }[k]
    return f'''<section class="calculation" id="{k}-simplicity"><div class="kicker">Counting by conjugacy class</div><h2>Why is {name} simple?</h2>
<p>Start with an element <i>x</i>. As <i>g</i> runs through the group, the elements <i>gxg</i>⁻¹ form its {{{{conjugacy|~<em>conjugacy class</em>~}}}}. A normal subgroup has to take each class in full or leave it out entirely. Its order must also {{{{lagrange|~divide the group order~}}}}.[[cameron]]</p>
<p>{'Take the identity and the 15 double swaps. That gives 16, which fails to divide 60. Can you find a combination between 1 and 60 that works?[[acount]]' if k=='alternating' else 'The browser computes the classes of '+name+' by conjugating with '+how+'.'}</p>
<div class="calcpanel"><div class="cap">Conjugacy class sizes</div><div class="pieces"></div>
<p>The identity stays selected. Choose other whole classes and see whether their total divides the group order.</p>
<output class="count" aria-live="polite"></output>
<div class="controls"><button class="allcases">Test every combination</button><button class="clearcase">Clear</button></div>
<div class="answer" aria-live="polite"></div></div>
<p>A sum that divides the order is only a candidate. You would still have to check that the elements form a subgroup. Here every intermediate sum fails, which proves simplicity for {name}. {argument}</p>
</section>'''
