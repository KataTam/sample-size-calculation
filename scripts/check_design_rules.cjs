const assert=require('node:assert/strict');
const {recommend,relevant,fields}=require('../site/design_questionnaire/design-rules.js');
const base={aim:'treatment',data:'new',structure:'independent',outcome:'binary',allocation:'individual',comparison:'parallel',claim:'superiority'};
const get=extra=>recommend({...base,...extra});
assert.match(get({}).title,/parallel-group/);assert(get({}).resources.includes('binary'));
assert(!get({claim:'noninferiority'}).resources.includes('binary'));
assert.match(get({allocation:'cluster',structure:'clustered'}).title,/Cluster/);
assert(!get({structure:'paired'}).resources.includes('binary'));
assert.match(get({comparison:'crossover',crossover:'yes',structure:'paired'}).title,/crossover/);
assert.match(get({comparison:'crossover',crossover:'no'}).title,/parallel-group/);
assert.match(get({comparison:'beforeafter'}).title,/clarification/);
for(const sampling of ['cohort','casecontrol','snapshot']){
 const r=get({aim:'association',sampling,data:'existing'});assert(r.resources.includes('cdc'));assert(!r.resources.includes('binary'));assert(!r.resources.includes('consort'));
}
assert.match(get({allocation:'observed',sampling:'casecontrol'}).title,/case-control/);
assert(get({aim:'diagnostic',reference:'no'}).decisions.some(x=>x.includes('reference standard')));
assert(get({aim:'prediction',prediction:'develop'}).resources.includes('riley'));
assert(!get({aim:'prediction',prediction:'validate'}).resources.includes('riley'));
assert(get({aim:'prevalence'}).resources.includes('prevalence'));
assert(!get({aim:'prevalence',structure:'clustered'}).resources.includes('prevalence'));
assert.match(get({aim:'incidence'}).title,/Cohort/);
assert.match(get({aim:'feasibility'}).title,/feasibility/);
assert.match(get({aim:'qualitative'}).title,/Qualitative/);
assert(!get({aim:'qualitative',comparison:'crossover',allocation:'cluster'}).resources.includes('cluster'));
assert.match(get({aim:'synthesis'}).title,/synthesis/);
assert(get({aim:'unsure'}).decisions.length);
assert(!relevant(fields.find(f=>f[0]==='crossover'),base));
console.log('Design rules passed: trial and observational branches, dependence, unresolved choices, tool eligibility, and hidden-answer exclusion.');

assert.match(get({data:'review'}).planning[0], /how many records/);
assert(get({data:'existing'}).resources.includes('fixed'));
assert(get({data:'existing'}).resources.includes('power'));
const completed = get({data:'completed'});
assert.match(completed.planning[0], /confidence interval/);
assert(!completed.resources.includes('binary'));
assert.equal(completed.resources[0], 'results');

const means={outcome:'continuous',groups:'two',adjust:'no'};
assert.match(get(means).methods.join(' '),/two-sample t-test.*Linear regression/);
for(const extra of [{groups:'many'},{adjust:'baseline'},{structure:'matched'},{structure:'repeated'},{data:'existing'},{claim:'equivalence'}])
 assert(!get({...means,...extra}).resources.includes('means'));
assert.match(get({...means,adjust:'baseline'}).methods.join(' '),/ANCOVA/);
assert.match(get({effect:'ratio'}).methods.join(' '),/risk ratio/);
assert(!get({effect:'odds'}).resources.includes('binary'));
assert.match(get({structure:'paired'}).methods.join(' '),/McNemar/);
assert.equal(recommend({}).methods.length,0);
assert.match(recommend({outcome:'continuous'}).methods.join(' '),/two-sample t-test/);
assert.equal(get({groups:'one'}).methods.length,0);
