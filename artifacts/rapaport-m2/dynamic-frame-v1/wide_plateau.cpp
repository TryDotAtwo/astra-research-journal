#include <bits/stdc++.h>
using namespace std;
string app(string a, char g){
 int n=a.size();
 for(int i=(g=='K');i+1<n;i+=2){swap(a[i],a[i+1]);if(g=='S')break;}return a;
}
string ident(int n){string r(n,0);iota(r.begin(),r.end(),0);return r;}
int main(int argc,char**argv){
 if(argc!=2)return 2;
 int W=stoi(argv[1]),n=W+3;
 if(W<2||W>26)return 2;
 string root=ident(n);
 unordered_map<string,string> rep;rep.reserve(500000);rep[root]="";
 vector<string> frontier{root};
 for(int d=1;d<=W;++d){
  vector<string> nf;
  for(const auto &p:frontier){string w=rep.at(p);
   for(char g:{'I','K','S'}){if(!w.empty()&&w.back()==g)continue;auto v=app(p,g);
    if(rep.emplace(v,w+g).second)nf.push_back(move(v));
   }
  }
  frontier=move(nf);cerr<<"depth "<<d<<" frontier "<<frontier.size()<<" classes "<<rep.size()<<endl;
 }

 constexpr int M=8, MAX_TESTS=64;
 unordered_map<string,vector<string>> alts,equiv;
 vector<string> layer{""};
 for(int d=1;d<=M;++d){vector<string> z;for(auto &w:layer)for(char g:{'I','K','S'})if(w.empty()||w.back()!=g)z.push_back(w+g);layer=move(z);}
 auto key=[&](const string&w,size_t i,int k){string p=root;for(size_t j=i;j<i+k;++j)p=app(move(p),w[j]);return p;};
 for(auto &w:layer)alts[key(w,0,M)].push_back(w);
 for(auto &[k,ws]:alts)if(ws.size()>1)for(auto &w:ws)equiv.emplace(w,ws);
 int tried=0,rows=0,hits=0;long long cuts=0;string l;
 while(getline(cin,l)){
  istringstream ss(l);int id,m;string w;ss>>id>>m>>w;
  if(id<2201||id>2264||m<n||w.size()<(size_t)W)continue;
  ++rows;bool found=false;int row_tries=0;
  // Fixed permutation of starts spreads the budget over the whole route.
  vector<size_t> starts(w.size()-M+1);iota(starts.begin(),starts.end(),0);
  mt19937 rng(4200+id);shuffle(starts.begin(),starts.end(),rng);
  for(size_t i:starts){
   if(row_tries>=MAX_TESTS||found)break;
   string old=w.substr(i,M);auto e=equiv.find(old);if(e==equiv.end())continue;
   for(const string& z:e->second){
    if(z==old)continue;
    if(row_tries>=MAX_TESTS)break;
    ++tried;++row_tries;w.replace(i,M,z);
    size_t first=i>=size_t(W-1)?i-(W-1):0,last=min(i+M-1,w.size()-W);
    for(size_t j=first;j<=last;++j){
     if(j<=i&&j+W>=i+M)continue;
     ++cuts;auto it=rep.find(key(w,j,W));if(it==rep.end())throw runtime_error("unknown class");
     if(it->second.size()<size_t(W)){
      ++hits;cout<<id<<" "<<i<<" "<<old<<" "<<z<<" "<<j<<" "<<it->second.size()<<" "<<it->second<<endl;
      found=true;break;
     }
    }
    w.replace(i,M,old);
    if(found)break;
   }
  }
 }
 cerr<<"RESULT rows "<<rows<<" equal_length_edits "<<tried<<" crossing_windows "<<cuts<<" hits "<<hits<<endl;
}
