import prisma from "@/lib/prisma";
import Image from "next/image";

// Define a type for the allowed user roles
type UserRole = "admin" | "teacher" | "student" | "parent";

// Define the Props type for the component
type UserCardProps = {
  type: UserRole;
};

const UserCard = async ({ type }: UserCardProps) => {
  // Use a map to correctly select the Prisma model based on the type
  // 'as any' is used here because Prisma's model types are not easily assignable to a simple common type
  // and we only need the 'count' method which all models share.
  const modelMap: Record<UserRole, any> = {
    admin: prisma.admin,
    teacher: prisma.teacher,
    student: prisma.student,
    parent: prisma.parent,
  };

  // 1. Fetch the count from the selected Prisma model
  const data = await modelMap[type].count();

  // 2. Determine colors based on the user type for better consistency/branding
  // Using a custom object makes the styling dependent on the 'type' prop, not the rendering order.
  const cardStyles = {
    admin: {
      bgColor: "bg-blue-600",
      textColor: "text-blue-100",
      // You can add an icon here for better visual distinction
    },
    teacher: {
      bgColor: "bg-green-600",
      textColor: "text-green-100",
    },
    student: {
      bgColor: "bg-yellow-500",
      textColor: "text-yellow-900",
    },
    parent: {
      bgColor: "bg-purple-600",
      textColor: "text-purple-100",
    },
  };

  const styles = cardStyles[type];
  const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);
  const pluralType = `${type}s`;
  
  // A small function to get a relevant icon/image (if available)
  const getIcon = (role: UserRole) => {
      switch (role) {
          case 'admin': return '/admin-alt.png'; // Placeholder image
          case 'teacher': return '/teacher.png'; // Placeholder image
          case 'student': return '/student.png'; // Placeholder image
          case 'parent': return '/parent.png'; // Placeholder image
          default: return '/user.png';
      }
  }

  return (
    // Updated styling to use 'styles.bgColor' instead of 'odd/even'
    <div className={`rounded-2xl p-4 flex-1 min-w-[130px] shadow-lg transition duration-300 ease-in-out hover:shadow-xl ${styles.bgColor}`}>
      <div className="flex justify-between items-start">
        {/* Changed year text color for contrast against the new background */}
        <span className={`text-[10px] bg-white px-2 py-1 rounded-full text-gray-700 font-bold`}>
          2024/25
        </span>
        
        {/* Added a dynamic icon for the user type */}
        <div className="p-1 rounded-full bg-white/30">
            <Image src={getIcon(type)} alt={`${capitalizedType} Icon`} width={24} height={24} className="opacity-80" />
        </div>
      </div>
      
      {/* Total count - made sure text color contrasts well */}
      <h1 className={`text-4xl font-extrabold my-4 ${styles.textColor}`}>{data}</h1>
      
      {/* Role name - capitalized and clearer text color */}
      <h2 className={`capitalize text-sm font-medium ${styles.textColor}`}>{pluralType}</h2>
    </div>
  );
};

export default UserCard;