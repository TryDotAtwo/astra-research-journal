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
 string line;
 uint64_t rows=0,win=0,hits=0,gain=0;vector<tuple<int,uint64_t,int,int,string>> winners;
 while(getline(cin,line)){
  istringstream s(line);int id,m;string w;s>>id>>m>>w;
  if(m<n||w.size()<(size_t)W)continue;
  ++rows;
  string p;
  for(size_t i=0;i+W<=w.size();++i){
   p=root;for(size_t j=i;j<i+W;++j)p=app(move(p),w[j]);
   auto k=rep.find(p);
   if(k==rep.end())throw runtime_error("missing BFS class");
   ++win;
   if(k->second.size()<(size_t)W){
    ++hits;gain+=W-k->second.size();winners.emplace_back(id,i,m,int(W-k->second.size()),k->second);
   }
  }
  if(rows%200==0)cerr<<"rows "<<rows<<" windows "<<win<<" hits "<<hits<<endl;
 }
 cerr<<"RESULT eligible_rows "<<rows<<" windows "<<win<<" shorter_windows "<<hits<<" gross_overlapping_gain "<<gain<<endl;
 for(auto &[id,i,m,d,w]:winners)cout<<id<<" "<<i<<" "<<m<<" "<<d<<" "<<w<<"\n";
}
