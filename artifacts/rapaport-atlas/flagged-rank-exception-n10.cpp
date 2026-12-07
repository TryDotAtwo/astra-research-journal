#include <algorithm>
#include <array>
#include <cassert>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <limits>
#include <vector>
constexpr int NS=10;
using P=std::array<int,NS>;
constexpr int N=3628800;
constexpr std::array<int,NS> F={1,1,2,6,24,120,720,5040,40320,362880};
P right(P p,const P& g){P y;for(int i=0;i<NS;++i)y[i]=p[g[i]];return y;}
P left(P p,const P& g){for(auto& q:p)q=g[q];return p;}
int paired(P p, const P& I) {
  int side=p[0]>p[1];
  if(side)p=right(p,I);
  int a=p[0],b=p[1];
  int pair=a*(2*NS-1-a)/2+b-a-1;
  int active=((1<<NS)-1)^(1<<a)^(1<<b),r=0;
  for(int j=2;j<NS;++j){r+=__builtin_popcount(active&((1<<p[j])-1))*F[NS-1-j];active^=1<<p[j];}
  return 2*(pair*F[NS-2]+r)+side;
}
struct Bits {
 std::vector<uint8_t> buf;
 Bits(int n):buf((n+3)/4){}
 void put(int i,int a){buf[i/4]|=a<<(2*(i%4));}
 int at(int i)const{return (buf[i/4]>>(2*(i%4)))&3;}
};
int main(){
 P id;for(int i=0;i<NS;++i)id[i]=i;
 P I=id,S=id,K=id;
 for(int i=0;i<NS-1;i+=2)std::swap(I[i],I[i+1]);
 std::swap(S[0],S[1]);for(int i=1;i<NS-1;i+=2)std::swap(K[i],K[i+1]);
 const std::array<P,3> gs={I,S,K};
 std::vector<std::array<int,3>> to(N);
 std::vector<uint8_t> visited(N);
 int q=0;
 P p=id;
 do{
   int x=paired(p,I);
   assert(x>=0&&x<N&&!visited[x]++);
   assert((x^paired(right(p,I),I))==1);
   for(int a=0;a<3;++a)to[x][a]=paired(left(p,gs[a]),I);
   ++q;
 }while(std::next_permutation(p.begin(),p.end()));
 assert(q==N&&paired(id,I)==0);
 visited.clear();visited.shrink_to_fit();
 std::vector<int> d(N,-1),bfs; d[0]=0;bfs.push_back(0);
 for(size_t i=0;i<bfs.size();++i)for(auto y:to[bfs[i]])if(d[y]<0)d[y]=d[bfs[i]]+1,bfs.push_back(y);
 assert(bfs.size()==N);
 Bits direct(N),proposal(N/2);
 std::vector<std::array<int,3>> c(N/2);
 std::vector<int> first(N);
 for(int x=1;x<N;++x){int a0=3;for(int a=0;a<3;++a)if(d[to[x][a]]==d[x]-1){++c[(x>>1)][a];a0=std::min(a0,a);}assert(a0<3);direct.put(x,a0);first[x]=a0;}
 for(int b=0;b<N/2;++b)proposal.put(b,std::max_element(c[b].begin(),c[b].end())-c[b].begin());
 Bits flagged(N/2);
 constexpr int BITS=10,B=(N/2+(1<<BITS)-1)>>BITS,MASK=(1<<BITS)-1;
 std::vector<uint32_t> offset(B+1);std::vector<uint16_t> data;
 for(int b=0;b<B;++b){
   offset[b]=data.size();
   for(int j=b<<BITS;j<std::min(N/2,(b+1)<<BITS);++j){
     int p=proposal.at(j), a[2]={p,p};bool split=false;
     for(int s=0;s<2;++s){
       int x=2*j+s;
       if(x&&d[to[x][p]]!=d[x]-1)a[s]=first[x],split=true;
     }
     flagged.put(j,split?3:p);
     if(split)data.push_back(((j&MASK)<<4)|(a[1]<<2)|a[0]);
   }
 }
 offset[B]=data.size();
 auto sparse=[&](int x){
   int j=x>>1,p=flagged.at(j);
   if(p!=3)return p;
   const int b=j>>BITS,k=(j&MASK)<<4;
   const auto e=data.begin()+offset[b+1],it=std::lower_bound(data.begin()+offset[b],e,k);
   assert(it!=e&&(*it>>4)==(j&MASK));
   return (*it>>(2*(x&1)))&3;
 };
 std::vector<int> routeFalls(N);int hits=0,calls=0,maximum=0,peakPage=0; std::vector<int> slow(N); uint64_t totalSlow=0;
 for(auto x:bfs)if(x){
   const int a=sparse(x), base=proposal.at((x>>1)),y=to[x][a];
   assert(d[y]==d[x]-1);
   assert(a==(d[to[x][base]]==d[x]-1?base:first[x]));
   slow[x]=slow[y]+(flagged.at(x>>1)==3);totalSlow+=slow[x];routeFalls[x]=routeFalls[y]+(a!=base);calls+=routeFalls[x];if(routeFalls[x])++hits;maximum=std::max(maximum,routeFalls[x]);
 }
 for(int i=0;i<B;++i)peakPage=std::max(peakPage,int(offset[i+1]-offset[i]));
 assert(calls>=hits);
 auto run=[&](auto decoder){
   uint64_t num=0,checksum=0;
   for(int i=1;i<N;++i){
     unsigned steps=0;
     for(int x=i;x;){const auto a=decoder(x);x=to[x][a];++steps;if(steps>(unsigned)d[i])std::abort();}
     assert(steps==(unsigned)d[i]); num+=steps;checksum+=uint64_t(i)*steps;
   }
   return std::pair{num,checksum};
 };
 std::vector<double> ms[2]; std::pair<uint64_t,uint64_t> result;
 for(int j=0;j<6;++j){int mode=j%2;auto t=std::chrono::steady_clock::now();auto v=mode?run(sparse):run([&](int x){return direct.at(x);});auto elapsed=std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t).count();ms[mode].push_back(elapsed);if(j) assert(v==result);else result=v;}
 std::cout<<"all starts "<<N-1<<" steps "<<result.first<<" checksum "<<result.second<<" exceptions "<<data.size()<<" calls "<<calls<<" slow "<<totalSlow<<" peakPage "<<peakPage<<" bytes "<<flagged.buf.size()+4*offset.size()+2*data.size()<<" / "<<direct.buf.size()<<"\n";
 for(auto& a:ms){std::sort(a.begin(),a.end());for(double t:a)std::cout<<t<<" ";std::cout<<"\n";}
}
