#include <algorithm>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;
struct E { int cost; int move; };
int n=0;
unordered_map<uint64_t,E> m;
E opt(uint32_t a,int h) {
 uint64_t key=(uint64_t(a)<<5)|h;
 if(auto it=m.find(key);it!=m.end()) return it->second;
 E best{1000000,-1};
 for(int j=0;j<n-1;j++){
  unsigned x=(a>>(2*j))&3u,y=(a>>(2*j+2))&3u;
  if(x<=y)continue;
  unsigned b=a^((x^y)<<(2*j))^((x^y)<<(2*j+2));
  for(int e=0;e<=1;e++){int v=2*j+e,c=1+abs(h-v)+opt(b,v).cost;if(c<best.cost)best={c,v};}
 }
 if(best.move<0)best.cost=h;
 return m.emplace(key,best).first->second;
}
int main(int argc,char** argv){
 int k=argc>1?atoi(argv[1]):3;n=4*k;assert(k>=1&&k<=3);
 uint32_t a=0;for(int i=0;i<n;i++)a|=(3u-i/k)<<(2*i);
 int cost=opt(a,0).cost;cout<<"k "<<k<<" cost "<<cost<<" states "<<m.size()<<"\n";
 int h=0,pay=0,sw=0;
 while(true){int v=opt(a,h).move;if(v<0)break;int j=v/2;
 unsigned x=(a>>(2*j))&3u,y=(a>>(2*j+2))&3u;assert(x>y);
 a^=((x^y)<<(2*j))^((x^y)<<(2*j+2));pay+=1+abs(h-v);sw++;h=v;
 cout<<j<<":"<<v%2<<" ";
 }
 cout<<"\n";assert(pay+h==cost&&sw==6*k*k);for(int i=0;i<n;i++)assert(((a>>(2*i))&3u)==unsigned(i/k));
}
