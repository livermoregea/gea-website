const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');
function load(file,modules={}){
 const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX}}).outputText,{exports,require:name=>{assert.ok(modules[name],name);return modules[name];}});return exports;
}
function client(roles={},signedIn=true){return {
 auth:{getUser:async()=>({data:{user:signedIn?{id:'current-user'}:null}})},
 from:table=>({select:()=>({eq:(column,id)=>{assert.equal(id,'current-user');assert.equal(column,table==='officer_profiles'?'id':'auth_user_id');return {maybeSingle:async()=>({data:roles[table]?(typeof roles[table]==='object'?roles[table]:{id:'membership'}):null,error:roles.missing===table?{code:'42P01'}:null})};}})}),
};}
test('Post-sign-in resolver rejects anonymous sessions and opens GEA One for signed-in accounts',async()=>{
 let supabase=client({},false);
 const page=load('app/account/redirect/page.tsx',{
 'next/navigation':{redirect:path=>{throw new Error('redirect:'+path);}},
 '@/lib/supabase/server':{createClient:async()=>supabase},
 '@/lib/supabase/config':{hasSupabaseConfig:()=>true},
 }).default;
 await assert.rejects(page(),/redirect:\/login/);
 supabase=client({officer_profiles:true,student_profiles:true});await assert.rejects(page(),/redirect:\/account$/);
 supabase=client({student_profiles:true});await assert.rejects(page(),/redirect:\/account$/);
});

const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
const {accountMemberships}=load('lib/account-landing.ts');
// Landing is common across roles. Exercise the former landing matrix at the
// membership boundary where workspace authorization is now decided.
const enabled = { id: 'membership', access_enabled: true };
const disabled = { id: 'membership', access_enabled: false };
for (const [name, roles, flags] of [
 ['admin officer and student', {admins:true,officer_profiles:enabled,student_profiles:true}, [true,false,true,true]],
 ['super-admin officer', {super_admins:true,officer_profiles:enabled}, [true,false,true,false]],
 ['teacher super-admin officer', {admins:true,super_admins:true,teacher_profiles:true,officer_profiles:enabled}, [true,true,true,false]],
 ['student officer', {student_profiles:true,officer_profiles:enabled}, [false,false,true,true]],
 ['officer without student membership', {officer_profiles:enabled}, [false,false,true,false]],
 ['teacher officer', {teacher_profiles:true,officer_profiles:enabled}, [false,true,true,false]],
 ['teacher', {teacher_profiles:true}, [false,true,false,false]],
 ['student', {student_profiles:true}, [false,false,false,true]],
 ['teacher before officer schema exists', {teacher_profiles:true,missing:'officer_profiles'}, [false,true,false,false]],
 ['student with disabled officer access', {officer_profiles:disabled,student_profiles:true}, [false,false,false,true]],
 ['disabled officer', {officer_profiles:disabled}, [false,false,false,false]],
 ['unassigned account', {}, [false,false,false,false]],
]) test('Current GEA One membership: '+name, async()=>{
 const entry=await accountMemberships(client(roles),'current-user');
 assert.deepEqual([entry.isAdmin,entry.isTeacher,entry.isOfficer,entry.isStudent],flags);
 assert.equal(entry.hasWorkspace,flags.slice(0,3).some(Boolean));
});
function accountHome(supabase){return load('app/account/page.tsx',{
 'react/jsx-runtime':require('react/jsx-runtime'),
 './home.module.css':{default:new Proxy({},{get:(_,key)=>String(key)})},
 'next/link':{default:({children,...props})=>React.createElement('a',props,children)},
 'next/navigation':{redirect:path=>{throw new Error('redirect:'+path);}},
 '@/components/DiscordConnect':{default:()=>null},'@/components/GEAOneBadge':{default:()=>React.createElement('span',null,'GEA One')},
 '@/components/WorkspaceGreeting':{default:({name})=>React.createElement('h1',null,`Good morning, ${name}.`)},
 '@/lib/discord/account-link':load('lib/discord/account-link.ts'),'@/lib/account-landing':{accountMemberships},
 '@/lib/supabase/server':{createClient:async()=>supabase},
 '@/lib/supabase/config':{hasSupabaseConfig:()=>true},
 }).default({searchParams:Promise.resolve({})});}
for(const [name,roles,expected,hidden] of [
 ['officer',{officer_profiles:true},['/leadership','/officerboard','/profile'],['/admin-portal-x7k9','/teacher']],
 ['teacher',{teacher_profiles:true},['/leadership','/admin-portal-x7k9','/profile'],['/officerboard','/teacher']],
 ['teacher with admin and officer access',{teacher_profiles:true,admins:true,officer_profiles:true},['/leadership','/admin-portal-x7k9','/profile'],['/teacher','/officerboard']],
 ['disabled officer',{officer_profiles:{id:'membership',access_enabled:false}},['/leadership','/profile'],['/officerboard','/admin-portal-x7k9','/teacher']],
])test('GEA One home shows only authorized workspace shortcuts: '+name,async()=>{
 const html=renderToStaticMarkup(await accountHome(client(roles)));
 assert.match(html,/Good morning/);
 for(const href of expected)assert.ok(html.includes(`href="${href}"`),href);
 for(const href of hidden)assert.ok(!html.includes(`href="${href}"`),href);
});
test('GEA One home links students to leadership applications and sends anonymous visitors to sign-in',async()=>{
 const html=renderToStaticMarkup(await accountHome(client({student_profiles:true})));
 assert.match(html,/href="\/leadership"/);
 assert.doesNotMatch(html,/Community forum|\/dashboard/);
 await assert.rejects(accountHome(client({},false)),/redirect:\/login/);
});

function mergedOfficers(supabase){return load('app/admin-portal-x7k9/officers/page.tsx',{
 'react/jsx-runtime':require('react/jsx-runtime'),
 'next/navigation':{redirect:path=>{throw new Error('redirect:'+path);}},
 '@/components/StaffPortal':{default:({children})=>React.createElement('section',null,children)},
 '@/components/officerboard/OfficerWorkspace':{default:({embedded})=>React.createElement('div',null,embedded?'Embedded officer accountability':'Standalone officers')},
 '@/components/PageNotice':{default:({title})=>React.createElement('h1',null,title)},
 '@/lib/discord/account-link':load('lib/discord/account-link.ts'),'@/lib/account-landing':{accountMemberships},
 '@/lib/supabase/server':{createClient:async()=>supabase},
 '@/lib/supabase/config':{hasSupabaseConfig:()=>true},
 }).default({searchParams:Promise.resolve({})});}
test('Merged officer workspace requires both staff and active officer membership',async()=>{
 await assert.rejects(mergedOfficers(client({},false)),/redirect:\/login/);
 await assert.rejects(mergedOfficers(client({student_profiles:true})),/redirect:\/account$/);
 await assert.rejects(mergedOfficers(client({officer_profiles:true})),/redirect:\/officerboard/);
 const denied=renderToStaticMarkup(await mergedOfficers(client({admins:true,officer_profiles:{id:'membership',access_enabled:false}})));
 assert.match(denied,/Officer access required/);
 for(const roles of [{admins:true,officer_profiles:true},{teacher_profiles:true,officer_profiles:true},{super_admins:true,officer_profiles:true}]){
  const html=renderToStaticMarkup(await mergedOfficers(client(roles)));
  assert.match(html,/Embedded officer accountability/);
 }
});
test('Legacy officer route takes staff into the merged workspace and leaves ordinary officers in their dashboard',async()=>{
 let supabase=client({admins:true,officer_profiles:true});
 const page=load('app/officerboard/page.tsx',{
  'react/jsx-runtime':require('react/jsx-runtime'),
  'next/navigation':{redirect:path=>{throw new Error('redirect:'+path);}},
  '@/components/officerboard/OfficerWorkspace':{default:()=>React.createElement('div',null,'Officer dashboard')},
  '@/lib/discord/account-link':load('lib/discord/account-link.ts'),'@/lib/account-landing':{accountMemberships},
  '@/lib/supabase/server':{createClient:async()=>supabase},
  '@/lib/supabase/config':{hasSupabaseConfig:()=>true},
 }).default;
 await assert.rejects(page(),/redirect:\/admin-portal-x7k9\/officers/);
 supabase=client({teacher_profiles:true,officer_profiles:true});
 await assert.rejects(page(),/redirect:\/admin-portal-x7k9\/officers/);
 supabase=client({officer_profiles:true,student_profiles:true});
 assert.match(renderToStaticMarkup(await page()),/Officer dashboard/);
});


test('GEA One home exposes one workspace entry instead of separate officer and planning cards',async()=>{
 for(const roles of [{officer_profiles:true},{admins:true,officer_profiles:true},{teacher_profiles:true,officer_profiles:true}]){
  const html=renderToStaticMarkup(await accountHome(client(roles)));
  assert.ok(!html.includes('href="/operations"'));
  assert.ok(!html.includes('Planning &amp; inbox'));
  const paths=[...html.matchAll(/href="(\/officerboard|\/admin-portal-x7k9)"/g)];
  assert.equal(paths.length,1);
 }
});
