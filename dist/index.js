"use strict";var c=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(t){throw (r=0, t)}};};var o=c(function(p,v){
var a=require('@stdlib/ndarray-base-ndarraylike2scalar/dist'),f=require('@stdlib/ndarray-base-numel-dimension/dist'),q=require('@stdlib/ndarray-base-stride/dist'),s=require('@stdlib/ndarray-base-offset/dist'),d=require('@stdlib/ndarray-base-data-buffer/dist'),x=require('@stdlib/blas-ext-base-gconjoin/dist').ndarray;function m(e){var r,t,n,u,i;return i=e[0],n=a(e[1]),u=a(e[2]),r=a(e[3]),t=a(e[4]),x(f(i,0),n,u,r,t,d(i),q(i,0),s(i))}v.exports=m
});var g=o();module.exports=g;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
