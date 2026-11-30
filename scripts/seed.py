import sys
import os
import random
import json

# Ensure root path is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.db import engine, SessionLocal, Base
from app.models import Hospital, Representative, Lead, AssignmentRun, AuditLog
from app.services.scoring import calculate_score

KARNATAKA_HOSPITALS = [
    # Bengaluru
    ("Manipal Hospital Old Airport Rd", "Bengaluru", 12.9592, 77.6534, 600, "Apex Multi-Specialty"),
    ("Fortis Hospital Bannerghatta", "Bengaluru", 12.8943, 77.5983, 450, "Tertiary Care"),
    ("Narayana Health City Bommasandra", "Bengaluru", 12.8090, 77.6976, 1200, "Apex Multi-Specialty"),
    ("Apollo Hospital Sheshadripuram", "Bengaluru", 12.9904, 77.5750, 300, "Tertiary Care"),
    ("St. John's Medical College Hospital", "Bengaluru", 12.9322, 77.6206, 1350, "Teaching Apex"),
    ("Aster CMI Hospital Hebbal", "Bengaluru", 13.0567, 77.5937, 500, "Tertiary Care"),
    ("Sakra World Hospital Marathahalli", "Bengaluru", 12.9348, 77.6917, 350, "Multi-Specialty"),
    ("BGS Gleneagles Global Hospital", "Bengaluru", 12.9067, 77.4988, 450, "Tertiary Care"),
    ("Cytecare Cancer Hospital Yelahanka", "Bengaluru", 13.1256, 77.6012, 150, "Specialized Oncology"),
    ("HCG Cancer Center KR Road", "Bengaluru", 12.9496, 77.5794, 250, "Specialized Oncology"),
    ("Columbia Asia Referral Hospital Yeshwanthpur", "Bengaluru", 13.0134, 77.5539, 200, "Tertiary Care"),
    ("Vydehi Institute of Medical Sciences", "Bengaluru", 12.9754, 77.7297, 1600, "Teaching Apex"),
    
    # Mysuru
    ("Apollo BGS Hospital Mysuru", "Mysuru", 12.3023, 76.6432, 250, "Tertiary Care"),
    ("JSS Hospital & Medical College", "Mysuru", 12.3061, 76.6578, 1800, "Teaching Apex"),
    ("Narayana Multispeciality Hospital Mysuru", "Mysuru", 12.3364, 76.6669, 200, "Multi-Specialty"),
    ("Cauvery Heart & Multi-Speciality Hospital", "Mysuru", 12.3312, 76.6345, 180, "Specialized Cardiology"),
    
    # Mangaluru & Udupi
    ("KMC Hospital Ambedkar Circle", "Mangaluru", 12.8718, 74.8427, 450, "Teaching Apex"),
    ("A.J. Hospital & Research Centre", "Mangaluru", 12.9038, 74.8562, 550, "Tertiary Care"),
    ("Father Muller Medical College Hospital", "Mangaluru", 12.8617, 74.8573, 1250, "Teaching Apex"),
    ("Kasturba Hospital Manipal", "Udupi", 13.3533, 74.7865, 2000, "Teaching Apex"),
    ("Adarsha Hospital Udupi", "Udupi", 13.3409, 74.7421, 150, "Multi-Specialty"),

    # Hubballi-Dharwad & Belagavi
    ("KIMS Karnataka Institute of Medical Sciences", "Hubballi", 15.3587, 75.1325, 1200, "Teaching Apex"),
    ("Suchirayu Hospital Hubballi", "Hubballi", 15.3378, 75.1489, 300, "Tertiary Care"),
    ("SDM College of Medical Sciences", "Dharwad", 15.4243, 75.0214, 1100, "Teaching Apex"),
    ("KLES Dr. Prabhakar Kore Hospital", "Belagavi", 15.8674, 74.5208, 2400, "Apex Multi-Specialty"),
    ("Lakeview Hospital Belagavi", "Belagavi", 15.8523, 74.5098, 200, "Multi-Specialty"),

    # Shivamogga & Davanagere
    ("McGann Teaching Hospital (SIMS)", "Shivamogga", 13.9299, 75.5681, 950, "Teaching Apex"),
    ("Sahyadri Narayana Multispeciality Hospital", "Shivamogga", 13.9189, 75.5891, 220, "Tertiary Care"),
    ("SS Institute of Medical Sciences", "Davanagere", 14.4426, 75.9218, 1100, "Teaching Apex"),
    ("Bapuji Hospital Davanagere", "Davanagere", 14.4644, 75.9181, 850, "Teaching Apex"),

    # Kalaburagi & Ballari
    ("ESIC Medical College Hospital Kalaburagi", "Kalaburagi", 17.3297, 76.8343, 500, "Teaching Apex"),
    ("Basaveshwara Teaching & General Hospital", "Kalaburagi", 17.3341, 76.8290, 750, "Tertiary Care"),
    ("VIMS Vijayanagar Institute of Medical Sciences", "Ballari", 15.1394, 76.9214, 1000, "Teaching Apex"),
    ("Jindal Sanjeevani Hospital Toranagallu", "Ballari", 15.2289, 76.6624, 150, "Multi-Specialty"),

    # Tumakuru & Hassan
    ("Siddaganga Hospital & Research Centre", "Tumakuru", 13.3379, 77.1010, 300, "Tertiary Care"),
    ("Sri Siddhartha Medical College Hospital", "Tumakuru", 13.3182, 77.0682, 850, "Teaching Apex"),
    ("Hassan Institute of Medical Sciences (HIMS)", "Hassan", 13.0033, 76.1004, 750, "Teaching Apex"),
    ("Mangala Hospital Hassan", "Hassan", 13.0089, 76.0967, 120, "Multi-Specialty"),
    ("District Hospital Chikkamagaluru", "Chikkamagaluru", 13.3153, 75.7754, 400, "District General"),
    ("General Hospital Madikeri", "Kodagu", 12.4244, 75.7382, 300, "District General"),
]

REPRESENTATIVES = [
    ("rep-1", "Aarav Sharma", "Bengaluru", 12.9716, 77.5946, "Oncology", 40, 25),
    ("rep-2", "Priya Nair", "Bengaluru", 12.9352, 77.6245, "Cardiology", 40, 19),
    ("rep-3", "Rohan Kulkarni", "Hubballi", 15.3647, 75.1240, "Diabetes", 35, 4),
    ("rep-4", "Ananya Hegde", "Mangaluru", 12.9141, 74.8560, "Diagnostics", 35, 3),
    ("rep-5", "Karthik Rao", "Mysuru", 12.2958, 76.6394, "Vaccines", 35, 14),
    ("rep-6", "Deepa Joshi", "Belagavi", 15.8497, 74.4977, "General", 30, 2),
    ("rep-7", "Vikram Patil", "Kalaburagi", 17.3297, 76.8343, "Oncology", 30, 5),
    ("rep-8", "Sneha Shenoy", "Shivamogga", 13.9299, 75.5681, "Cardiology", 30, 2),
]

DOCTORS = [
    ("Dr. Rajeshwar Deshmukh", "Director of Oncology", "Oncology"),
    ("Dr. Nalini Sundaram", "Chief of Cardiology", "Cardiology"),
    ("Dr. Vinayaka Bhat", "Head of Critical Care (ICU)", "Diagnostics"),
    ("Dr. Meenakshi Iyer", "Senior Consultant Diabetology", "Diabetes"),
    ("Dr. Santosh Chandran", "Chair of Neurology", "General"),
    ("Dr. Arvind Swamy", "Head of Nephrology & Dialysis", "Diagnostics"),
    ("Dr. Shailaja Prabhu", "Chief Medical Officer", "Vaccines"),
    ("Dr. Harish Nayak", "Director of Pulmonology", "General"),
    ("Dr. Sunita Kulkarni", "Infectious Disease Specialist", "Vaccines"),
    ("Dr. Praveen Shenoy", "Head of Surgical Oncology", "Oncology"),
    ("Dr. Kavitha Reddy", "Cardiothoracic Surgeon", "Cardiology"),
    ("Dr. Girish Kamat", "Senior Consultant General Medicine", "Diabetes"),
    ("Dr. Anupama Shastri", "Pediatric Intensive Care Lead", "Vaccines"),
    ("Dr. Rameshwar Patil", "Neurosurgeon & Stroke Lead", "General"),
    ("Dr. Sudha Murthy-Bhat", "Kidney Transplant Director", "Diagnostics"),
    ("Dr. Chetan Gowda", "Interventional Cardiologist", "Cardiology"),
    ("Dr. Vidya Baliga", "Medical Oncology Consultant", "Oncology"),
    ("Dr. Anand Hegde", "Chest Physician", "General"),
    ("Dr. Mohan Kumar", "Chief Pharmacologist & Formulary Chair", "Diabetes"),
    ("Dr. Rashmi Pai", "Clinical Research Director", "Oncology")
]

def seed_database():
    print("Initializing SQLite database tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # 1. Seed Hospitals
        hospitals = []
        for i, (name, city, lat, lon, beds, h_type) in enumerate(KARNATAKA_HOSPITALS):
            hosp_id = f"hosp-{i+1:03d}"
            hosp = Hospital(
                id=hosp_id,
                name=name,
                city=city,
                state="Karnataka",
                lat=lat,
                lon=lon,
                beds=beds,
                type=h_type
            )
            db.add(hosp)
            hospitals.append(hosp)
        db.commit()
        print(f"Seeded {len(hospitals)} Karnataka hospitals.")

        # 2. Seed Representatives
        reps = []
        for (r_id, name, city, lat, lon, spec, cap, cur_load) in REPRESENTATIVES:
            rep = Representative(
                id=r_id,
                name=name,
                home_city=city,
                lat=lat,
                lon=lon,
                specialty_focus=spec,
                capacity=cap,
                open_leads=cur_load
            )
            db.add(rep)
            reps.append(rep)
        db.commit()
        print(f"Seeded {len(reps)} representatives.")

        # 3. Seed Realistic Leads
        rep_pool = (
            ["rep-1"] * 25 +
            ["rep-2"] * 19 +
            ["rep-5"] * 14 +
            ["rep-3"] * 4 +
            ["rep-7"] * 5 +
            ["rep-4"] * 3 +
            ["rep-6"] * 2 +
            ["rep-8"] * 2
        )
        
        # Add 16 unassigned leads to illustrate Hungarian Optimization allocation
        total_lead_count = len(rep_pool) + 16
        leads = []

        for idx in range(total_lead_count):
            doc = DOCTORS[idx % len(DOCTORS)]
            hosp = hospitals[idx % len(hospitals)]
            assigned_rep = rep_pool[idx] if idx < len(rep_pool) else None

            visits = 3 if hosp.beds > 400 else 1
            contact_days = (idx % 14) + 1
            samples = 2 if hosp.beds > 500 else 1
            source = "Referral" if idx % 3 == 0 else "Medical Conference"

            score, tier, top_factors = calculate_score(
                visits_90d=visits,
                days_since_last_contact=contact_days,
                beds=hosp.beds,
                samples_accepted=samples,
                source=source,
                specialty=doc[2],
                has_email=True
            )

            status = random.choice(["Contacted", "Meeting Scheduled", "Under Review"]) if assigned_rep else "New"
            doc_email = f"{doc[0].lower().replace(' ', '.').replace('dr.', '')}@{hosp.city.lower()}med.org"
            phone = f"+91 98{random.randint(10000000, 99999999)}"

            lead = Lead(
                id=f"lead-{idx+1:03d}",
                doctor_name=doc[0],
                designation=doc[1],
                specialty=doc[2],
                hospital_id=hosp.id,
                phone=phone,
                email=doc_email,
                source=source,
                visits_90d=visits,
                days_since_last_contact=contact_days,
                samples_accepted=samples,
                notes=f"Active tertiary inpatient volume in {hosp.city}. Formulary review pending.",
                status=status,
                score=score,
                tier=tier,
                top_factors=json.dumps(top_factors),
                assigned_rep_id=assigned_rep,
                est_value=50000.0 + (hosp.beds * 250)
            )
            db.add(lead)
            leads.append(lead)

        db.commit()
        print(f"Seeded {len(leads)} realistic leads (with {len([l for l in leads if not l.assigned_rep_id])} pending assignment).")

        # 4. Record baseline naive run
        run = AssignmentRun(
            method="naive",
            n_leads=len(rep_pool),
            workload_variance=78.4,
            avg_distance_km=142.6,
            assignments_json="[]"
        )
        db.add(run)

        # 5. Audit Log
        audit = AuditLog(
            user_id="system-seed",
            action="SEED_DATABASE",
            entity="system",
            entity_id="init"
        )
        db.add(audit)
        db.commit()
        print("Database seeded successfully with Karnataka healthcare and rep distribution data!")

    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        raise e
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
