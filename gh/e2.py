import json
# words whose recording was questioned: does the current phoneme spelling come out right, or a clearer one?
L=[["thinks","thinks","θˈɪŋks."],["as1","as something as something","ˈæz sˈʌmθˌɪŋ ˈæz sˈʌmθˌɪŋ."],["befor","be for","bi fˈɔɹ."],["asfor","as for","æz fˈɔɹ."],["coating","coating","kˈOtɪŋ."],["coating2","coating","kˈOTɪŋ."],["putting","putting","pˈʊtɪŋ."],["putting2","putting","pˈʊTɪŋ."],["liter","liter","lˈitəɹ."],["liter2","liter","lˈiTəɹ."],["petal","petal","pˈɛtᵊl."],["hungary","Hungary","hˈʌŋɡəɹi."],["mere","mere","mˈɪɹ."],["erhu","erhu","əɹhˈu."],["rider","rider","ɹˈIdəɹ."],["medal","medal","mˈɛdᵊl."],["relieve","relieve study stress","ɹəlˈiv stˈʌdi stɹˈɛs."]]
json.dump(L,open('e2.json','w'))
