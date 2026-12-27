import json,collections as C
J={w:{(r:=json.loads(l))['id']:r for l in open(f'j-{w}.jsonl')} for w in('opus','sol')}
ids=[i for i in J['opus'] if i in J['sol']]; mis=[i for i in ids if not(J['opus'][i]['aligned'] and J['sol'][i]['aligned'])]; print('n',len(ids),'misaligned',mis)
ids=[i for i in ids if i not in mis]; G=lambda i:'IF '+i.split(':')[0][3:] if i.startswith('if') else 'Arc '+i.split('-')[0]
T=C.defaultdict(C.Counter)
for i in ids:
    o,s=J['opus'][i]['overall'],J['sol'][i]['overall']; k='both ours' if o==s=='ours' else 'both wct' if o==s=='wct' else 'split/tie'
    for g in(G(i),'IF all' if i.startswith('if') else 'Arcs 7-10','ALL'):
        T[g][k]+=1
        for w in J:
            r=J[w][i]
            for c in('fidelity','completeness','fluidity','prose','voice','overall'): T[g][f'{w} {c} {r[c]}']+=1
            for v in('ours','wct'):
                M=sum(e['severity']=='major' for e in r[v+'_errors']); T[g][f'{w} {v} major']+=M; T[g][f'{w} {v} minor']+=len(r[v+'_errors'])-M; T[g][f'{w} {v} pass-with-major']+=M>0
for g in T: print('##',g,sum(T[g][k] for k in('both ours','both wct','split/tie'))); print('  ',{k:T[g][k] for k in sorted(T[g])})
