import projectData from '../Data/Projects.json';
import { ExternalLinkIcon } from '../Icons';

// Outlined "pill" for each technology a project was built with.
const tagClass = 'mr-2 my-2 inline-block select-none rounded-md border border-[#f8f9fa] px-3 py-1.5 text-center align-middle text-white transition-colors duration-150 hover:bg-[#f8f9fa] hover:text-black';

function Projects() {
    return (
        <div className='page-container'>
            <div className='inline-block'>
                <h1 className='typewriter font-mono'>Projects</h1>
            </div>
            {/* md (768px) and up get the table, phones get cards. */}
            <div className='hidden md:block'>
                {projectTable}
            </div>
            <div className='md:hidden'>
                {projectMobile}
            </div>
        </div>
    );
}

export default Projects;


function extractDomain(url) {
    try {
        return new URL(url).hostname;
    } catch {
        return null;
    }
}

const headCellClass = 'border-b border-white/15 p-2';
const cellClass = 'border-b border-white/15 px-0 py-4 align-middle';

const projectTable = (
    <table className='mb-4 w-full border-collapse'>
        <thead className='border-b-[0.1em] [font-size:larger]'>
            <tr>
                <td className={headCellClass}>Year</td>
                <td className={headCellClass}>Title</td>
                <td className={headCellClass}>Type</td>
                <td className={headCellClass}>Built with</td>
                <td className={headCellClass}>Link</td>
            </tr>
        </thead>
        <tbody>
            {projectData.map((item, index) => (
                <tr key={index} className='transition-colors duration-[50ms] ease-in-out hover:bg-white/10'>
                    <td className={`${cellClass} pl-2`}>{item.year}</td>
                    <td className={cellClass}>{item.title}</td>
                    <td className={cellClass}>{item.type}</td>
                    <td className={`${cellClass} md:w-1/3`}>
                        {item.tag.map((tagItem, tagIndex) => (
                            <div key={tagIndex} className={tagClass}>
                                {tagItem}
                            </div>
                        ))}
                    </td>
                    <td className={cellClass}>
                        <a href={item.link} target='_blank' rel='noopener noreferrer'>
                            {extractDomain(item.link)}
                            <ExternalLinkIcon className='ml-2 text-base' />
                        </a>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

const projectMobile = (
    <div>
        {projectData.map((item, index) => (
            <div className='m-2 rounded-md border border-[#d2d2d2]' key={index}>
                <a href={item.link} target='_blank' rel='noopener noreferrer' className='block'>
                    <div className='p-4'>
                        <div className='flex justify-between'>
                            <h5>{item.title}</h5>
                            <ExternalLinkIcon className='ml-2 text-base' />
                        </div>
                        <p>{item.type}, {item.year}</p>
                        {item.tag.map((tagItem, tagIndex) => (
                            <div key={tagIndex} className={tagClass}>
                                {tagItem}
                            </div>
                        ))}
                    </div>
                </a>
            </div>
        ))}
    </div>
);
