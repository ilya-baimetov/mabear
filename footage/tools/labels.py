"""Hand labels from the per-shot review sheets (clusters/review/rNN.jpg), by global shot index g.
Y = Bear's yard exterior, summer daylight; I = Bear's house interior (I_w = winter-decorated);
M = Masha's house and yard; W = winter exterior; everything else O (forest, wolves' van, titles, credits)."""
import json
from pathlib import Path
R=lambda a,b: list(range(a,b+1))
Y = (R(33,46)+[56,79,92,100,101,103,104,122,125,126,127]
     + R(146,176)+[178]+R(181,185)+[187]+R(189,192)+R(194,207)+R(209,219)+R(221,226)+[228]
     + R(326,329)+R(371,386)
     + [427,429,430,542]+R(546,548)
     + R(890,895)
     + [933,934]+R(948,974)+[980]+R(985,998)+R(1007,1026)+R(1035,1042)+R(1044,1058)+R(1060,1091))
I = (R(2,32)+R(47,55)+R(57,77)+R(80,90)+[93]+R(96,99)+R(117,121)+[123,124]+R(128,140)
     + [186]+R(289,313)+R(322,325)+R(330,370)+R(407,412)
     + R(418,425)+[x for x in R(431,545) if x!=542]
     + [889]+R(896,903)+R(975,979)+R(981,984)+R(999,1006)+R(1027,1034)+[1043])
I_w = R(555,630)+R(676,717)
M = R(814,831)+R(935,947)
W = R(631,675)+R(718,730)
lab={}
for name,s in (("Y",Y),("I",I),("I_w",I_w),("M",M),("W",W)):
    for g in s:
        assert g not in lab, g; lab[g]=name
ROOT=Path(__file__).resolve().parents[1]
idx=json.load(open(ROOT/'clusters/review/index.json'))
out=[dict(i,label=lab.get(i['g'],'O')) for i in idx]
json.dump(out,open(ROOT/'labels/shot_labels.json','w'),indent=0)
from collections import Counter
print(Counter(o['label'] for o in out))
