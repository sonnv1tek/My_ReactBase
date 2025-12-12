import CustomButton from "../../components/customButton/CustomButton";
import CustomSearchBar from "../../components/customSearchBar/CustomSearchBar";
import CustomSelect from "../../components/customSelect/CustomSelect";
import CustomTextField from "../../components/customTextField/CustomTextField";

const TestPage = () => {
  return (
    <div className="bg-gray-100 p-6 min-h-screen">
      <div className="bg-white p-8 flex gap-4 flex-wrap">
        <CustomButton label="Test" />
        <CustomSearchBar  />
        <CustomTextField value="Text test" />
        <CustomSelect 
            options={[{value:'1',label:'123'},{value:'2',label:'32323'},]}
            value={['1']}
        />
        {/* <ConfirmModal open/> */}
      </div>
    </div>
  );
};

export default TestPage;
