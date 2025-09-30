'''
from functools import reduce
reduce(function,iterable)
'''
from functools import reduce
numbers=[1,2,3,4,5]
result=reduce(lambda a,b:a+b,numbers)
print(result)

from functools import reduce
n=5
nums=list(range(1,n+1))
factorial = reduce(lambda a,b:a*b,nums)
print(factorial)