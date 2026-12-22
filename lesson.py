"""A continuous first reading of the classification proof. The SVG plates are derived here."""
from itertools import permutations
from math import pi, sin, cos, hypot

def position(i,n,r=78):
    return r*sin(2*pi*i/n),-r*cos(2*pi*i/n)

def point(p):
    return '%.3f,%.3f'%p

def orbit(n):
    vals=[0]
    while (v:=(vals[-1]+2)%n)!=0:
        vals.append(v)
    return vals

def dial(n):
    visits=orbit(n)
    col='#8b3023' if n==6 else '#224961'
    label=' → '.join(map(str,visits+[0]))
    lines=[f'<svg class="dial" viewBox="-127 -127 254 254" role="img" aria-label="Step by two around {n} positions, {label}">',
        '<g stroke="#86745a" fill="none"><circle r="119" stroke-width=".9"/><circle r="116" stroke-width=".45"/><circle r="78" stroke-dasharray="2 2" stroke-width=".65"/>']
    for i in range(n*10):
        major=i%10==0
        lines.append(f'<path d="M{point(position(i,n*10,115))} L{point(position(i,n*10,110 if major else 112))}" stroke-width="{1 if major else .48}"/>')
    lines.append('</g>')
    for v in visits:
        x,y=position(v,n)
        a,b=position(v+2,n)
        length=hypot(a-x,b-y)
        dx,dy=(a-x)/length,(b-y)/length
        tip=(a-10*dx,b-10*dy)
        base=(a-21*dx,b-21*dy)
        left=(base[0]-dy*3.9,base[1]+dx*3.9)
        right=(base[0]+dy*3.9,base[1]-dx*3.9)
        lines.append(f'<path d="M{point((x,y))} L{point(tip)}" stroke="{col}" stroke-width="1.8"/><path d="M{point(left)} L{point(tip)} L{point(right)} L{point((base[0]+3*dx,base[1]+3*dy))}Z" fill="{col}"/>')
    for i in range(n):
        x,y=position(i,n)
        u,v=position(i,n,98)
        ink=col if i in visits else '#7d6f57'
        fill=col if i in visits else '#fbf4e3'
        if i==0:lines.append(f'<circle cx="{x}" cy="{y}" r="9" fill="none" stroke="{col}"/>')
        lines.append(f'<circle cx="{x}" cy="{y}" r="5.5" fill="{fill}" stroke="{ink}" stroke-width="1.6"/><text x="{u}" y="{v+6}" text-anchor="middle" font-size="21" fill="{ink}">{i}</text>')
    lines.append('</svg>')
    return f'<figure>{"".join(lines)}<figcaption><strong>{["Six","Seven"][n-6]} positions</strong><span>{label}</span></figcaption></figure>'

def half_turns():
    identity=tuple(range(5))
    def product(s,t):
        return tuple(s[i] for i in t)
    group=[p for p in permutations(identity) if sum(p[i]>p[j] for i in identity for j in range(i+1,5))%2==0]
    turns=[p for p in group if p!=identity and product(p,p)==identity]
    assert len(group)==60 and len(turns)==15
    triples=[[p for p in turns if p[i]==i] for i in identity]
    assert all(len(t)==3 for t in triples)
    for t in triples:
        for p in t:
            assert {q for q in turns if product(q,p)==product(p,q)}==set(t)
    return triples

def triangles():
    items=[]
    for i,triple in enumerate(half_turns(),1):
        pts=[position(j,3,35) for j in range(3)]
        ink='#8b3023' if i==5 else '#224961'
        parts=[f'<svg viewBox="-55 -51 110 87" aria-hidden="true"><polygon points="{" ".join(point(p) for p in pts)}" fill="{ink}" fill-opacity=".045" stroke="{ink}" stroke-width="1.65"/>']
        for j,p in enumerate(triple):
            cycles=''.join(f'({a+1} {b+1})' for a,b in enumerate(p) if a<b)
            x,y=pts[j]
            parts.append(f'<g><title>{cycles}</title><circle cx="{x}" cy="{y}" r="6.1" fill="#faf3e2" stroke="{ink}"/><circle cx="{x}" cy="{y}" r="3.8" fill="{ink}"/></g>')
        parts.append('</svg>')
        items.append(f'<div>{"".join(parts)}<span>Fixes {i}</span></div>')
    return '<figure class="halves"><div class="triples">'+''.join(items)+'</div><figcaption>Each dot is a half-turn. A line joins two that commute. The five triangles have no edges between them.</figcaption></figure>'

def chapter(heading):
    return heading('A guide to the proof','Could a group be missing?',
        'Finding a 27th sporadic group would be enough to overturn the classification. How do you rule out a discovery nobody has made? Start by imagining the smallest group that escaped the list. {{induction|Every ~smaller simple group~ is now accounted for.}}[[asch smith]]')+'''
<article class="lesson-proof">
<section id="clocks"><h2>Can the missing group be a clock?</h2>
<p>On a clock, moving two places and then three has the same effect as moving three and then two. The moves {{commutes|~<em>commute</em>~}}. Suppose every pair of moves in the missing group behaves this way.[[cameron]]</p>
<p>Start at zero on each clock. Add two until you get back to zero.</p>
<div class="two-dials">'''+dial(6)+dial(7)+'''</div>
<p>On the six-place clock the step reaches only 0, 2 and 4. Those shifts form a smaller group inside the six shifts, a <em>subgroup</em>. On the seven-place clock the same step visits every position.[[cameron]]</p>
<p>Pick a move other than the identity. The moves you can reach by repeating it form a subgroup. Under our assumption that all moves commute, {{abeliannormal|~every subgroup is normal~.}} Simplicity leaves just two possibilities. The subgroup already contains our move, so it can’t be the identity alone. It must be the whole group. That’s what it means to be cyclic.[[cameron]]</p>
<p>Its size must be prime. If the clock had <i>ab</i> positions with <i>a</i> and <i>b</i> both greater than one, a step of <i>a</i> would visit just <i>b</i> positions. {{abelian|Every finite commutative simple group is ~cyclic of prime order~.}}[[cameron smith]]</p></section>
<section id="even"><h2>What must the missing group contain?</h2>
<p>All the prime clocks are on the list. Somewhere in the missing group, then, two moves must give different answers when you reverse their order. From that one observation we can deduce something surprising. {{evenorder|The missing group has an ~even number~ of elements.}}[[odd]]</p>
<p>Here we’re borrowing <a href="history.html#feit-thompson">255 pages of work</a> by Walter Feit and John Thompson. They proved that {{odd|all ^0^finite^ groups of ~^1^odd order^~ are ^2^solvable^.}} That means they can be broken down into simple factors that are all abelian. Our group is already simple, and it isn’t abelian. Odd order is out.[[odd feit oddlean cameron]]</p>
<p>Set the identity aside. An odd number of moves remain. Match each move with its inverse. Pairs use up two moves at a time, so at least one move must be its own inverse. Such a move has order two. We have found an {{ordinal|~<em>involution</em>~}}.[[asch]]</p>
<figure class="paired-count"><div><b>1</b><span>identity</span></div><i>+</i><div><b>22 pairs</b><span>opposite rotations</span></div><i>+</i><div><b>15</b><span>half-turns</span></div><i>=</i><div><b>60</b><span>rotations</span></div></figure>
<p>To see what an involution can tell us, try the argument on a group we know. Of the 60 rotations of the <a href="index.html#alternating">icosahedron</a>, 44 pair off. That leaves the identity and 15 half-turns. Each half-turn undoes itself.[[a5 cay]]</p></section>
<section id="graph"><h2>Which half-turns commute?</h2>
<p>Write those rotations as elements of A₅. Each half-turn swaps two pairs of letters and leaves the fifth letter still. With 5 held still there are just three possibilities.[[a5]]</p>
<div class="swaps" aria-label="The three double transpositions fixing five"><span>(1 2)(3 4)</span><span>(1 3)(2 4)</span><span>(1 4)(2 3)</span></div>
<p>Do the first two in either order and you get the third. All three commute with one another. Could a fourth half-turn commute with the first? The first permutation fixes only 5. Any move commuting with it must take 5 to another letter fixed by the first permutation. So it must also fix 5, and we have already listed all the half-turns that do. Draw a line between two half-turns if they commute. The three that fix 5 make a triangle. Nothing else can join it. Each of the other four letters gives another triangle.[[a5]]</p>
'''+triangles()+'''
<p>We can draw the same kind of graph for <em>any</em> finite simple group whose elements do not all commute. {{graph|Put a dot for ^0^each involution^. Join two distinct dots when ~^1^their moves commute^~.}} Can we get from any dot to any other along the lines? For A₅, the answer is no.[[graphdef]]</p></section>
<section id="centralizer"><h2>What a triangle tells us</h2>
<p>Fix the first half-turn, <i>t</i> = (1 2)(3 4). What else commutes with it? A permutation must fix 5 and preserve or exchange the two pairs. Of the eight permutations that do this, just four are even. They are the identity and the three half-turns in our triangle. Together they form the {{central|~centralizer~ of <i>t</i>}}.[[a5]]</p>
<div class="equation">{{central|~C<sub>G</sub>(t)~ = { g ∈ G &nbsp;|&nbsp; gt = tg } }}</div>
<p>There is another way to count the dots now. {{classsize|The ~index of this subgroup~ is 60 ÷ 4 = 15.}} That is the number of conjugates of <i>t</i>, all the half-turns in our picture.[[a5 smith]]</p>
<p>In our hypothetical missing group, the centralizer must be smaller than the group. Otherwise the involution would be {{center|~in the center~}}, making the subgroup of order two it generates normal. In 1955, <a href="history.html#brauer">Brauer and Fowler</a> proved that only finitely many finite simple groups can share a given involution centralizer.[[smith]]</p>
</section><section id="recognition"><h2>What if the graph falls apart?</h2>
<p>Return to the missing group and draw its graph. Could it break into pieces like the five triangles? A recognition theorem says that {{disconnected|a finite nonabelian simple group of even order whose ~involution graph falls into separate pieces~ is on the list.}} Why should a gap between two dots tell us anything? Look at just one connected piece. The moves that preserve it form a subgroup. The proof shows that this subgroup has an unusually restrictive property called <em>strong embedding</em>. The Bender–Suzuki theorem then narrows the possibilities to known groups.[[discsource smith]]</p>
<p>Our imagined counterexample has only one option left. Its graph has to be connected. The proof next counts {{two_rank|how many ~independent commuting involutions~ fit together}} and studies the subgroups around them. A single branch can lead to several classes. For instance, {{lowrank|the ~low 2-rank case~ includes A₇ and M₁₁.}} {{cases|Each ~further case~ either identifies a listed group or leads to a contradiction.}}[[reduction asch]]</p>
<p>One approach compares the centralizers with other subgroups, such as the normalizer of a subgroup of prime-power order. {{local|A normalizer consists of the elements that ~carry the subgroup to itself~ by conjugation.}} The aim is to show that the pattern of these smaller groups forces a particular answer.[[asch smith]]</p>
<h2>Why the smallest?</h2><p>Now the choice we made at the beginning pays off. Take any proper subgroup and form a quotient of it. That quotient has at most as many elements as the subgroup, so it is smaller than the missing group. If the quotient is simple, we already know it is on the list.[[reduction]]</p>
<p>For example, consider the <a href="history.html#quasithin">quasithin case</a>. Suppose a finite nonabelian simple group is of {{chartwo|~characteristic 2-type~}}, and all {{smaller|~nonabelian simple quotients~ of its proper subgroups are on the list.}} If its {{evenrank|~even rank~}} is at most two, {{qt|the group itself is ~on the list~.}}[[qtlean]]</p>
<p>This is the outline of the argument. Each of the recognition theorems we’ve borrowed requires a proof of its own. A smallest missing group would have to lie in one of them, and every branch puts it back on the list. In Lean, {{realization|the fact that the ~listed constructions~ give simple groups}} is a separate result.[[four result]]</p></section>
<section id="applications"><h2>What can we do with the proof?</h2>
<p>Remember the walk that visited all seven points by adding two? It solves a pairing problem on C₇. The general solution uses the classification. A second problem, about a graph with 126 vertices, uses a geometric theorem from inside the proof.[[ax apps]]</p>
<h3 id="hall-paige">Pairing the elements of a group</h3>
<p>Give each element <i>x</i> of a finite group a partner <i>θ(x)</i>. Use each partner once. Can the products <i>xθ(x)</i> also run through the group exactly once? Such a pairing is called a <em>complete mapping</em>. In <a href="index.html#cyclic">C₇</a> we can pair each element with itself. The group operation is addition, and doubling visits each residue once.[[bray]]</p>
<table class="pair"><caption>The identity pairing on C₇</caption><tbody><tr><th scope="row">x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th scope="row">x + x</th><td>0</td><td>2</td><td>4</td><td>6</td><td>1</td><td>3</td><td>5</td></tr></tbody></table>
<p>Marshall Hall Jr. and L. J. Paige proved a {{hallnecessity|~necessary condition~}} in 1955. A Sylow 2-subgroup has order equal to the largest power of two dividing the group order. {{hall|^0^A complete mapping exists^ ~^1^exactly when^~ ^2^the Sylow 2-subgroups are trivial or noncyclic^.}} Stewart Wilcox reduced the problem to simple groups. He settled the Lie type cases apart from the Tits group. Anthony Evans handled that group and all but one of the sporadics. The last holdout was J₄. John Bray announced the solution and published the details with Qi Cai, Peter Cameron, Pablo Spiga and Hua Zhang.[[bray hpcode]]</p>
<h3 id="tutte">Hearing the Tutte 12-cage</h3>
<figure class="tutte"><img loading="lazy" width="500" height="500" src="assets/tutte.svg" alt="A shortest cycle in red among the 126 vertices of the Tutte graph."><figcaption>The Tutte 12-cage.[[tutte]]</figcaption></figure>
<p>Suppose someone erased the entire drawing and left you just a list of numbers. Could you reconstruct the graph? The numbers come from a matrix with one row and one column per vertex. Write a 1 for adjacent vertices and a 0 otherwise. Its eigenvalues, counted with multiplicity, form the graph’s spectrum. Edwin van Dam and Willem Haemers recorded a striking answer for the Tutte 12-cage. {{tutte|The ~spectrum determines the graph~ up to relabeling.}}[[spectrum tcode]]</p>
<p>From the spectrum the proof recovers {{cage|~three neighbours~ for each vertex and no cycle shorter than twelve edges.}} Start at an edge and branch out in both directions. Each new vertex gives you two ways forward. For five rounds the paths can’t meet, or there would be a short cycle. That accounts for 2 × (1 + 2 + 4 + 8 + 16 + 32) = 126 vertices, every vertex in the graph. Together with bipartiteness, this tight fit gives a geometry called a generalized hexagon of order two. A uniqueness theorem of Arjeh Cohen and Jacques Tits identifies this geometry up to exchanging points and lines. The exchange leaves its incidence graph unchanged.[[cohen ax tcode]]</p></section>
</article>'''
