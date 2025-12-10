import Announcements from "@/components/Announcements";
import BigCalendarContainer from "@/components/BigCalendarContainer";
import EventCalendar from "@/components/EventCalendar";
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

const StudentPage = async () => {
  const { userId } = auth();

  // If userId is not found (though protected routes should prevent this), 
  // you might want to handle it explicitly, but let's assume it exists for now.

  const classItem = await prisma.class.findMany({
    where: {
      students: { some: { id: userId! } },
    },
  });

  // 1. **Check if classItem is not empty**
  const classId = classItem.length > 0 ? classItem[0].id : undefined; 

  // console.log(classItem); // Keep for debugging if needed

  return (
    <div className="p-4 flex gap-4 flex-col xl:flex-row">
      {/* LEFT */}
      <div className="w-full xl:w-2/3">
        <div className="h-full bg-white p-4 rounded-md">
          <h1 className="text-xl font-semibold">Schedule (4A)</h1>
          {/* 2. **Conditionally render BigCalendarContainer** */}
          {classId ? (
            <BigCalendarContainer type="classId" id={classId} />
          ) : (
            <div className="mt-4 text-gray-500">No class found for this student.</div> 
            // You can replace this with any appropriate fallback UI
          )}
        </div>
      </div>
      {/* RIGHT */}
      <div className="w-full xl:w-1/3 flex flex-col gap-8">
        <EventCalendar />
        <Announcements />
      </div>
    </div>
  );
};

export default StudentPage;