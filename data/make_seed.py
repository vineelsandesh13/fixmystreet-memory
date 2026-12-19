import json
S=[("Ayyappa Society Road","Madhapur","pothole",[
("2026-01-05","complaint","Deep pothole near the society arch. Two-wheelers skidding.","Ravi K."),
("2026-01-09","promise","Ward engineer's office promised a repair by Jan 16.","GHMC Ward Office"),
("2026-01-20","closed","Ticket marked resolved. No photo attached.","GHMC"),
("2026-01-23","dispute","Pothole is still there. The patch washed out.","3 residents"),
("2026-02-02","complaint","Same pothole, wider after the rain.","Sneha R."),
("2026-02-05","promise","Contractor promised a permanent fix by Feb 15.","Sri Sai Infra"),
("2026-02-20","closed","Marked resolved after a cold-mix patch.","Sri Sai Infra"),
("2026-02-24","dispute","Patch broke again within four days.","5 residents"),
("2026-03-08","complaint","Third report. An auto rickshaw lost a wheel here.","Imran S."),
("2026-03-20","complaint","Fourth report. Water collects in the hole at night.","Kavya M."),
("2026-04-02","complaint","Fifth report. Children walk on the road to avoid it.","Lakshmi P.")]),
("Kukatpally Housing Board Road","Kukatpally","drain overflow",[
("2026-06-10","complaint","Drain overflowing onto the road near the bus stop.","Venkat D."),
("2026-06-12","promise","Silt removal promised by Jun 20.","Zonal Sanitation"),
("2026-06-25","closed","Marked resolved. Drain cleaned.","Zonal Sanitation"),
("2026-06-28","dispute","Road flooded again after one hour of rain.","4 residents"),
("2026-07-14","complaint","Sewage on the road again during the monsoon.","Anitha G."),
("2026-07-16","promise","Engineer promised a culvert inspection by Jul 25.","Zonal Engineer")]),
("Road No. 12, Banjara Hills","Banjara Hills","garbage",[
("2026-03-03","complaint","Garbage point not cleared for five days.","Farhan A."),
("2026-03-05","promise","Daily pickup promised from Mar 10.","Sanitation Contractor"),
("2026-03-25","complaint","Pickup stopped after one week.","Farhan A."),
("2026-04-12","complaint","Garbage point overflowing onto the footpath.","Meera J."),
("2026-04-15","closed","Marked resolved. Bins replaced.","Sanitation Contractor"),
("2026-04-18","dispute","Bins replaced but pickup still irregular.","3 residents")]),
("Sunder Nagar Lane","Secunderabad","streetlight",[
("2026-05-02","complaint","Streetlight out at the lane entrance.","Prasad N."),
("2026-05-19","complaint","Three lights dark. Women avoid the lane after 7 pm.","Radhika T."),
("2026-05-21","promise","Electrician visit promised by May 28.","Electrical Section"),
("2026-05-30","closed","Marked resolved. Bulbs replaced.","Electrical Section"),
("2026-06-02","verified","Residents confirmed all lights working.","6 residents")])]
out=[];i=1
for st,area,cat,evs in S:
    for d,t,x,a in evs:
        out.append(dict(id=i,street=st,area=area,category=cat,date=d,type=t,text=x,actor=a));i+=1
json.dump(out,open(__import__("pathlib").Path(__file__).with_name("seed_complaints.json"),"w"),indent=1,ensure_ascii=False);print(len(out),"events")
