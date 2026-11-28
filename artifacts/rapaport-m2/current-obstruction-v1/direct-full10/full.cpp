
#include <array>
#include <algorithm>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <limits>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;
using I=__int128_t;
constexpr int n=10,N=3628800,S=262144,T=224,r=35,width=20;
string q(I x){if(x<0)return "-"+q(-x);if(x<10)return string(1,char('0'+x));return q(x/10)+char('0'+x%10);}
struct Graph{vector<int8_t>w=vector<int8_t>(N),sg=vector<int8_t>(N/2);vector<int32_t>x=vector<int32_t>(N/2);array<vector<int8_t>,r> f;};
template<class B> void readv(ifstream& in,B& a){in.read((char*)a.data(),a.size()*sizeof(a[0]));if(!in)throw runtime_error("truncated graph");}
template<class A,class B> I dot(const A&a,const B&b){
 I out=0;
 for(int k=0;k<N;k+=256){int64_t z=0; for(int i=k;i<min(N,k+256);++i)z+=int64_t(a[i])*int64_t(b[i]);out+=z;}
 return out;
}
struct Col{vector<int32_t> y,e;};
Col calc(const Graph& g,int d,int sign){
 const auto &f=g.f[d];
 vector<int32_t> y(N),z(N),wp(N),wq(N),wx(N),targ(N);
 vector<int64_t> h(N);
 for(int i=0;i<N;++i){
  int p=i%width==0?i+width-1:i-1;
  wp[i]=8-sign*g.w[p]; wq[i]=8+sign*g.w[i]; wx[i]=8+sign*g.sg[i/2];
  targ[i]=g.x[i/2]^(i&1);h[i]=int64_t(800)*S*f[i];
  if(wp[i]<0||wq[i]<0||wx[i]<0||wp[i]+wq[i]+wx[i]+8!=32||targ[i]<0||targ[i]>=N)throw runtime_error("row");
 }
 for(int t=0;t<=T;++t){
  const bool last=t==T;
  for(int i=0;i<N;++i){
   int p=i%width==0?i+width-1:i-1, a=i%width==width-1?i-width+1:i+1;
   int64_t c=h[i]+25*(int64_t(wp[i])*y[p]+int64_t(wq[i])*y[a]+int64_t(wx[i])*y[targ[i]]+int64_t(8)*y[i]);
   int64_t off=last?c-832LL*y[i]:(c>=0?(c+416)/832:-((-c+416)/832));
   if(off<-536870911LL||off>536870911LL)throw runtime_error("array and dot safety bound");
   z[i]=off;
  }
  if(!last)y.swap(z);
 }
 for(auto a:z)if(a<-5000000||a>5000000)throw runtime_error("dot safety residual budget");
 return {move(y),move(z)};
}
template<class F> void mat(F f){cout<<"[";for(int i=0;i<r;++i){if(i)cout<<",";cout<<"[";for(int j=0;j<r;++j){if(j)cout<<",";cout<<"\""<<q(f(i,j))<<"\"";}cout<<"]";}cout<<"]";}
int main(){
 for(auto s:{"adjacent","crossing"}){
  string name=s; Graph g; ifstream in(name+".bin",ios::binary);
  readv(in,g.w);readv(in,g.sg);readv(in,g.x);
  for(auto& f:g.f){f.resize(N);readv(in,f);}
  for(int i=0;i<N;++i){int t=g.x[i/2]^(i&1);if(t<0||t>=N||(g.x[t/2]^(t&1))!=i||g.sg[t/2]!=-g.sg[i/2])throw runtime_error("adjoint X edge");}
  if(name=="adjacent"){cout<<"{\"T\":"<<T<<",\"S\":"<<S<<",\"N\":"<<N<<",\"G\":";mat([&](int i,int j){return dot(g.f[i],g.f[j]);});cout<<"}"<<endl;}
  array<Col,r> R,L;
  #pragma omp parallel for num_threads(3)
  for(int i=0;i<2*r;++i){if(i<r)R[i]=calc(g,i,1);else L[i-r]=calc(g,i-r,-1);
   #pragma omp critical
   cerr<<name<<" direction "<<(i<r?"+":"-")<<" column "<<i%r<<" complete\n";
  }
  cout<<"{\"mode\":\""<<name<<"\",\"Q\":";
  mat([&](int i,int j){return I(1600)*S*dot(g.f[i],R[j].y)+2*dot(L[i].y,R[j].e);});
  cout<<",\"W\":";mat([&](int i,int j){return 25*(dot(L[i].e,L[j].e)+dot(R[i].e,R[j].e));});cout<<"}"<<endl;
 }
}
