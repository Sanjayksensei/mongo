class calcualtor
{
    add(a,b)
    {
        return a+b;
    }
}
class advancecalc extends calcualtor
{
    sub(a,b)
    {
        return a-b;
    }
}
const obj1 = new advancecalc();
console.log(obj1.add(10,5));
console.log(obj1.sub(10,5));