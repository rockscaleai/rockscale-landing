import { IContactInformation, ISocialLinks, ITeamMember } from '@/interface';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import ContactInformation from './ContactInformation';
const TeamMemberImg = ({ data }: { data: Partial<ITeamMember> }) => {
  const { contactInformation, social } = data;

  return (
    <RevealAnimation delay={0.2}>
      <div className="bg-secondary border-background-4 dark:border-background-8 dark:bg-background-8 relative col-span-12 space-y-2.5 overflow-hidden rounded-[20px] border backdrop-blur-[12.5px] md:col-span-5">
        <figure className="bg-background-1 relative z-1 -ml-[1px] flex justify-center overflow-hidden rounded-b-[20px]">
          <Image src={data.userImg as string} alt="team-member-single img" width={600} height={600} />
        </figure>
        <ContactInformation
          contactInformation={contactInformation as IContactInformation}
          social={social as ISocialLinks}
        />
      </div>
    </RevealAnimation>
  );
};

export default TeamMemberImg;
