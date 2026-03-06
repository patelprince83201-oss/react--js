# str1 ="prince"
# str2='prince'
# str3 ="""prince """

# str = "my name is prince.\nmy age is 22."
# str2 ="and plese meet my brother kaushik.\nand kausik meet rajan my manger"
# print(str +str2)

# str = "prince"
# print(str[-6:-3])  


# str = "my name is prince .and i am study in i msc-it . in paython language."
# str =str.capitalize()
# print(str.replace("paython","java"))
# print( str.find("name"))
# print (str.count("i"))


# inr = "the inr is the less then to the $.and the $ is the most power full to  the inr"
# print(inr.count("$"))

# light = "red"

# if(light == "red"):
#     print("stop the car")
# elif(light == "grenn"):
#     print( "you can go")
# elif(light == "blue"):
#     print ("wait")


# marks = 89

# if(marks >= 90 and marks<=100):
#     print("gread A")
# elif(marks >=80 and marks<=90):
#     print("gead B")
# elif(marks >=60 and marks <= 80):
#     print("geade c")
# else:
#     print( "you are file")


# age = int(input("enter your age:")) 

# if( age >= 18 ):
#     if( age >=80 and age <=100):
#         print("you can not dirve")
#     else:
#         print("you cand dirve")
# else:
#     print( "your laicnace has been blocked")
# num = int(input("enter thr number" ))

# rem = num % 2
# if(rem == 0):
#     print("this numbe has  even")
# else:
#     print("numbr is odd")


# num1 = int(input("enter the number"))
# num2 = int(input("enter the number"))
# num3 = int(input("enter the number"))
# num4 = int(input("enter the number"))

# if (num1 > num2 and num1 > num3 and num1 > num4 ):
#     print("gretesr num :",num1)
# elif(num2 > num3 and num2 > num4):
#     print("gretest num:",num2)
# elif( num3 >num4):
#     print("greterst num:",num3 )
# else:
#     print("gretest number:",num)

# num = int(input("enetr the number"))
# # ram = num%7
# if(num % 7 == 0):
#     print("number has divide by seven")
# else:
#     print("number has not divide by seven")







#list = [33,2,55,66]
# list =["a","b","d","c","f"] it isalso use in a charter
# print(list.append(102))
# print(list.sort())# asending order sav thi nanu pele
# print (list.sort(reverse=True))#disneding order sav thi motu pele 

# print(list)

# list  = ['a','b','c','d']
# list.reverse()
# print(list)


# list =['1','2','4','3']
# list.insert(2,55)
# print( list)

# list = ["prince","raj","parthhik "]
# list.pop(1)
# print(list)

# tup = (1,2,2,23,2,)
# print(tup[-4 :-1])   

# print(tup.index(23)) # index na () ma value lakhva ni and aa index no number kaya index per che a restun karse.
# print(tup.count(2)) # value enter karva ni



# ex
# movies =[]

# movie1 = str(input("enter your fev movie1 name")) #extra line used in a append
# movies.append(movie1)
# movie2 = str(input("enter your fev movie2 name"))
# movies.append(movie2)

# movies.append(str(input("enter your fev movie3 name"))) #dairect;y append use in a input line
# # movies.append(movie3)

# print(movies)


# project = []

# project.append(str(input('enter your frist pojrct')))
# project.append(str(input( "enter the second projrct")))
# project.append(str(input('ente rthe third projrct')))

# print(project)


# list = [1,2,2,1]
# print(list.copy())
# print(list.reverse())
# print( list )


# list =['red',"blue","red"]

# listcopy = list.copy()
# listreves  = list.reverse()   #listcopy ne revers kare

# if(listcopy == list):
#     print("palindrome")   # palindrome mins agd thi vacho to bi sem lage and pachad yhi vacho to  bi sem lage likr="121"
# else :
#     print("not palindrome")


# grand  = ["A","B","C","A","D","B"]
# # print(grand.sort(reverse=True)) #dicendig order 
# print(grand.sort) #asneding orders
# print(grand)


#dicnaris 

# null = {

# }
# print( null)

# null["name"]="prince"
# print(null)


student  = {
 "name" : "prince",
  "age" : 40,

 "subject" : {
     "paython" : 33.33,
     "java" :40,
 }
}
print( student.get("name"))