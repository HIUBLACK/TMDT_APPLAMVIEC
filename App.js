import React, { useState, useRef } from 'react';
import {
  StyleSheet, Text, View, Dimensions, TouchableOpacity,
  SafeAreaView, FlatList, StatusBar, Image, TextInput, ScrollView,Modal
} from 'react-native';

const { width, height } = Dimensions.get('window');

// --- DỮ LIỆU ONBOARDING ---
const ONBOARDING_DATA = [
  { id: '1', type: 'splash', title: 'VIVU JOB', backgroundColor: '#FFB300', logoLetter: 'V' },
  { id: '2', title: 'Tìm kiếm công việc', description: 'Hãy xác định 5 ưu tiên hàng đầu của bạn, liệu đó là văn hóa công ty hay mức lương', image: 'https://cdn-icons-png.flaticon.com/512/1055/1055666.png' },
  { id: '3', title: 'Xem danh sách job', description: 'Danh sách việc làm của chúng tôi rất đa dạng ngành nghề, giúp bạn dễ dàng tìm được công việc ưng ý nhất.', image: 'https://cdn-icons-png.flaticon.com/512/3201/3201558.png' },
  { id: '4', title: 'Ứng tuyển việc tốt nhất', description: 'Ứng tuyển công việc mơ ước cực kỳ nhanh chóng và dễ dàng.', image: 'https://cdn-icons-png.flaticon.com/512/201/201614.png' },
  { id: '5', title: 'Xây dựng sự nghiệp của bạn', description: 'Chúng tôi giúp bạn tìm công việc mơ ước dựa trên kỹ năng, địa điểm và nhu cầu thị trường.', buttonText: 'Khám phá', image: 'https://cdn-icons-png.flaticon.com/512/6073/6073873.png' },
  { id: '6', title: 'Kiến tạo sự nghiệp mơ ước cùng Job', description: 'Chúng tôi giúp bạn tìm việc mơ ước theo kỹ năng, địa điểm và sở thích để xây dựng sự nghiệp.', buttonText: 'Khám phá', image: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png' },
];

export default function App() {
  const [screen, setScreen] = useState('onboarding'); // 'onboarding', 'login', hoặc 'forgot_password','register','success_info','main','job_detail'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userRole, setUserRole] = useState('candidate'); // 'candidate' hoặc 'employer'
  const flatListRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [tab, setTab] = useState('home');
  const goToLogin = () => setScreen('login');
  const [menuVisible, setMenuVisible] = useState(false);
  

// 2. Thêm luồng render

 if (screen === 'candidate_profile') {
    return (
      <ApplicantProfileDetail 
        onBack={() => setScreen('employer_main')} 
        setScreen={setScreen} 
      />
    );
  }

  if (screen === 'employer_main') {
  return <EmployerDashboard setScreen={setScreen} />;
}
if (screen === 'applicant_list') {
  return <ApplicantList setScreen={setScreen} />; // Màn hình hiển thị ảnh image_2b17e7.png
}
  
  if (screen === 'main') {
    return (
      <View style={{ flex: 1 }}>
        <MainTabNavigation 
          setScreen={setScreen} 
          setMenuVisible={setMenuVisible} // Truyền xuống để nhấn Avatar mở được Menu
        />
        {/* UserMenu đặt ở đây để hiện lên khi menuVisible = true */}
        <UserMenu 
          visible={menuVisible} 
          onClose={() => setMenuVisible(false)} 
          setScreen={setScreen} 
        />
      </View>
    );
  }
  if (screen === 'job_detail') {
    return <JobDetailScreen onBack={() => setScreen('main')} setScreen={setScreen} />;
  }
  if (screen === 'apply_form') {
    return (
      <ApplyFormScreen
        setScreen={setScreen} // PHẢI CÓ DÒNG NÀY để nút "Đăng ký ngay" hoạt động
        onBack={() => setScreen('job_detail')}
      />
    )
  } else if (screen === 'apply_success') {
    return (
      <ApplySuccessScreen
        setScreen={setScreen} // Truyền vào để chuyển sang màn hình Theo dõi
      />
    );
  } else if (screen === 'apply_status') {
    return <ApplyStatusScreen onBack={() => setScreen('main')} />;
  }

 
  if (screen === 'success_info') {
    return (
      <JobPreferenceFlow
        setScreen={setScreen} // <-- Thêm dòng này để "cấp quyền" chuyển màn hình
        onComplete={() => setScreen('main')}
      />
    );
  }
  if (screen === 'register') {
    return (
      <RegisterFlow
        userRole={userRole}
        setUserRole={setUserRole}
        onBack={() => setScreen('login')}
        onSwitchToLogin={() => setScreen('login')}
      />
    );
  }
  /////////////////////////////////////////QUÊN MẬT KHẨU
  if (screen === 'forgot_password') {
    return <ForgotPasswordFlow
      onBack={() => setScreen('login')}
      onComplete={() => setScreen('login')} />;
  }
  // --- GIAO DIỆN MÀN HÌNH LOGIN (Cập nhật nút Nhà tuyển dụng) ---
  if (screen === 'login') {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <StatusBar barStyle="dark-content" />
        <TouchableOpacity onPress={() => setScreen('onboarding')} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.loginContent}>
          <Text style={styles.loginHeader}>Chào mừng bạn quay lại!</Text>
          <Text style={styles.loginSub}>Vui lòng nhập thông tin cá nhân</Text>

          {/* Tab chuyển đổi Ứng viên / Nhà tuyển dụng */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabBtn, userRole === 'candidate' ? styles.activeTab : styles.inactiveTab]}
              onPress={() => setUserRole('candidate')}
            >
              <Text style={userRole === 'candidate' ? styles.activeTabText : styles.inactiveTabText}>Ứng viên</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabBtn, userRole === 'employer' ? styles.activeTab : styles.inactiveTab]}
              onPress={() => setUserRole('employer')}
            >
              <Text style={userRole === 'employer' ? styles.activeTabText : styles.inactiveTabText}>Nhà tuyển dụng</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder={userRole === 'candidate' ? "vivu@gmail.com" : "hr@company.com"}
              placeholderTextColor="#CCC"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mật khẩu</Text>
            <View style={styles.passwordContainer}>
              <TextInput style={[styles.input, { flex: 1, borderWidth: 0 }]} placeholder="Mật khẩu" secureTextEntry placeholderTextColor="#CCC" />
              <Text style={{ paddingRight: 10, color: '#AAA' }}>👁️</Text>
            </View>
          </View>

          <TouchableOpacity onPress={() => setScreen('forgot_password')}>
            <Text style={styles.forgotPass}>Quên mật khẩu?</Text>
          </TouchableOpacity>

         <TouchableOpacity
  style={styles.loginBtn}
  onPress={() => {
    if (userRole === 'employer') {
      setScreen('employer_main'); // Chuyển đến trang chủ Nhà tuyển dụng
    } else {
      setScreen('success_info'); // Luồng cũ của Ứng viên
    }
  }}
>
  <Text style={styles.loginBtnText}>Đăng nhập</Text>
</TouchableOpacity>

          <View style={styles.orSection}>
            <View style={styles.line} /><Text style={styles.orText}> or sign in with </Text><View style={styles.line} />
          </View>

          <Text style={styles.footerText}>
            Chưa có tài khoản?
            <Text style={styles.signUpText} onPress={() => setScreen('register')}> Đăng ký</Text>
          </Text>
        </View>
      </SafeAreaView>
    );
    return <OnboardingScreen setScreen={setScreen} />;
  }

  // --- GIAO DIỆN ONBOARDING (Giữ nguyên) ---
  const renderOnboarding = ({ item, index }) => {
    if (item.type === 'splash') {
      return (
        <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
          <View style={styles.splashContent}>
            <View style={styles.logoCircle}><Text style={styles.logoText}>{item.logoLetter}</Text></View>
            <Text style={styles.splashBrand}>{item.title}</Text>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.slide}>
        <View style={styles.bgCircleTop} />
        <View style={styles.bgCircleBottom} />
        <SafeAreaView style={styles.onboardContent}>
          <View style={styles.imageBox}>
            <Image source={{ uri: item.image }} style={styles.img} resizeMode="contain" />
          </View>
          <View style={styles.textBox}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </View>
          <View style={styles.dotRow}>
            {ONBOARDING_DATA.slice(1).map((_, i) => (
              <View key={i} style={[styles.dot, { backgroundColor: (currentIndex - 1) === i ? '#FFB300' : '#E0E0E0' }]} />
            ))}
          </View>
          <View style={styles.footerOnboard}>
            {item.buttonText ? (
              <TouchableOpacity style={styles.btnExplore} onPress={goToLogin}>
                <Text style={styles.btnExploreText}>{item.buttonText}</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.btnRow}>
                <TouchableOpacity onPress={() => flatListRef.current.scrollToEnd()}><Text style={styles.skip}>Bỏ qua</Text></TouchableOpacity>
                <TouchableOpacity style={styles.btnNext} onPress={() => flatListRef.current.scrollToIndex({ index: index + 1 })}>
                  <Text style={styles.btnNextText}>Tiếp theo</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </SafeAreaView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        renderItem={renderOnboarding}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
// --- GIAO DIỆN QUÊN MẬT KHẨU (4 BƯỚC) ---
const ForgotPasswordFlow = ({ onBack, onComplete }) => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Reset, 4: Success

  const renderStep = () => {
    switch (step) {
      case 1: // Màn hình Xác nhận Email
        return (
          <View style={styles.loginContent}>
            <Text style={styles.loginHeader}>Xác nhận Email</Text>
            <Text style={styles.loginSub}>Nhập email hoặc số điện thoại để xác thực</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nhập email của bạn</Text>
              <TextInput style={styles.input} placeholder="g**************1@gmail.com" placeholderTextColor="#CCC" />
            </View>
            <TouchableOpacity style={styles.loginBtn} onPress={() => setStep(2)}>
              <Text style={styles.loginBtnText}>Gửi mã xác thực</Text>
            </TouchableOpacity>
          </View>
        );
      case 2: // Màn hình Nhập mã gồm 4 chữ số
        return (
          <View style={styles.loginContent}>
            <Text style={styles.loginHeader}>Nhập mã gồm 4 chữ số</Text>
            <Text style={styles.loginSub}>Nhập mã 4 chữ số bạn đã nhận được qua email</Text>
            <View style={styles.otpRow}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <View key={i} style={styles.otpBox} />
              ))}
            </View>
            <Text style={styles.resendText}>Tôi không tìm thấy mã xác nhận, <Text style={{ color: '#F44336' }}>Gửi lại.</Text></Text>
            <TouchableOpacity style={styles.loginBtn} onPress={() => setStep(3)}>
              <Text style={styles.loginBtnText}>Xác nhận</Text>
            </TouchableOpacity>
          </View>
        );
      case 3: // Màn hình Đặt lại mật khẩu
        return (
          <View style={styles.loginContent}>
            <Text style={styles.loginHeader}>Đặt lại mật khẩu</Text>
            <Text style={styles.loginSub}>Mật khẩu phải có từ 8-10 ký tự.</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nhập mật khẩu</Text>
              <TextInput style={styles.input} placeholder="mật khẩu" secureTextEntry />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nhập lại mật khẩu</Text>
              <TextInput style={styles.input} placeholder="mật khẩu" secureTextEntry />
            </View>
            <TouchableOpacity style={styles.loginBtn} onPress={() => setStep(4)}>
              <Text style={styles.loginBtnText}>Xác nhận</Text>
            </TouchableOpacity>
          </View>
        );
      case 4: // Màn hình Đổi mật khẩu thành công
        return (
          <View style={[styles.loginContent, { alignItems: 'center', marginTop: 50 }]}>
            <View style={styles.successCircle}>
              <Text style={{ color: '#FFF', fontSize: 40 }}>✓</Text>
            </View>
            <Text style={[styles.loginHeader, { marginTop: 20 }]}>Đổi mật khẩu thành công</Text>
            <Text style={[styles.loginSub, { textAlign: 'center' }]}>Bằng cách nhấn đăng ký, bạn xác nhận đồng ý với chính sách bảo mật và điều khoản điều kiện của chúng tôi</Text>
            <TouchableOpacity style={[styles.loginBtn, { width: '100%', marginTop: 20 }]} onPress={onComplete}>
              <Text style={styles.loginBtnText}>Quay lại Đăng nhập</Text>
            </TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.loginContainer}>
      {step < 4 && (
        <TouchableOpacity onPress={step === 1 ? onBack : () => setStep(step - 1)} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      )}
      {renderStep()}
    </SafeAreaView>
  );
};

/////////////////////////////////////////////////
// --- GIAO DIỆN ĐĂNG KÝ (Cập nhật màn hình thành công) ---
const RegisterFlow = ({ onBack, onSwitchToLogin, userRole, setUserRole }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  // Màn hình thông báo đăng ký thành công
  if (isSuccess) {
    return (
      <SafeAreaView style={[styles.loginContainer, { justifyContent: 'center', alignItems: 'center' }]}>
        <View style={styles.successCircle}>
          <Text style={{ color: '#FFF', fontSize: 40 }}>✓</Text>
        </View>
        <Text style={[styles.loginHeader, { marginTop: 20 }]}>Đăng ký thành công</Text>
        <Text style={[styles.loginSub, { textAlign: 'center', paddingHorizontal: 40 }]}>
          Bằng cách nhấn đăng ký, bạn xác nhận đồng ý với chính sách bảo mật và điều khoản điều kiện của chúng tôi
        </Text>
        <TouchableOpacity
          style={[styles.loginBtn, { width: '80%', marginTop: 30 }]}
          onPress={onSwitchToLogin} // Chuyển về trang đăng nhập
        >
          <Text style={styles.loginBtnText}>Đăng nhập ngay</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Màn hình nhập thông tin đăng ký (Giữ nguyên như trước)
  return (
    <SafeAreaView style={styles.loginContainer}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>

      <View style={styles.loginContent}>
        <Text style={styles.loginHeader}>Đăng ký</Text>
        <Text style={styles.loginSub}>Vui lòng nhập thông tin cá nhân</Text>

        {/* Tab chuyển đổi vai trò giống màn Login */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tabBtn, userRole === 'candidate' ? styles.activeTab : styles.inactiveTab]}
            onPress={() => setUserRole('candidate')}
          >
            <Text style={userRole === 'candidate' ? styles.activeTabText : styles.inactiveTabText}>Ứng viên</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, userRole === 'employer' ? styles.activeTab : styles.inactiveTab]}
            onPress={() => setUserRole('employer')}
          >
            <Text style={userRole === 'employer' ? styles.activeTabText : styles.inactiveTabText}>Nhà tuyển dụng</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Họ và tên</Text>
          <TextInput style={styles.input} placeholder="Nguyễn Thanh Hiếu" placeholderTextColor="#CCC" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput style={styles.input} placeholder="hieu_2251220098@dau.edu.vn" placeholderTextColor="#CCC" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mật khẩu</Text>
          <View style={styles.passwordContainer}>
            <TextInput style={[styles.input, { flex: 1, borderWidth: 0 }]} placeholder="Mật khẩu" secureTextEntry />
            <Text style={{ paddingRight: 10, color: '#AAA' }}>👁️</Text>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nhập lại mật khẩu</Text>
          <View style={styles.passwordContainer}>
            <TextInput style={[styles.input, { flex: 1, borderWidth: 0 }]} placeholder="Nhập lại mật khẩu" secureTextEntry />
            <Text style={{ paddingRight: 10, color: '#AAA' }}>👁️</Text>
          </View>
        </View>

        <View style={styles.checkboxRow}>
          <View style={styles.checkboxTick}><Text style={{ color: '#FFF', fontSize: 10 }}>✓</Text></View>
          <Text style={styles.checkboxText}>
            Tôi đồng ý với điều khoản dịch vụ và chính sách bảo mật
          </Text>
        </View>

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => setIsSuccess(true)} // Giả lập đăng ký thành công khi bấm nút
        >
          <Text style={styles.loginBtnText}>Đăng ký</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onSwitchToLogin} style={{ marginTop: 20 }}>
          <Text style={styles.footerText}>Bạn đã có tài khoản? <Text style={styles.signUpText}>Đăng nhập</Text></Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
////
const JobPreferenceFlow = ({ onComplete, setScreen }) => { // <-- Thêm setScreen vào đây
  const [step, setStep] = useState(1);

  const categories = ['Designer', 'Developer', 'Administrative', 'Marketing', 'Management', 'Others'];
  const jobTypes = ['Full-Time', 'Part-Time', 'Contract', 'Internship', 'Freelance'];

  const renderSelection = (title, items) => (
    <SafeAreaView style={styles.prefContainer}>
      <View style={styles.prefHeader}>
        <TouchableOpacity onPress={onComplete}><Text style={styles.closeBtn}>✕</Text></TouchableOpacity>
        <Text style={styles.brandTitle}>VIVU</Text>
        <View style={{ width: 20 }} />
      </View>

      <View style={styles.prefContent}>
        <Text style={styles.prefQuestion}>Bạn đang tìm loại công việc nào?</Text>

        {items.map((item, index) => (
          <TouchableOpacity key={index} style={styles.selectItem}>
            <View style={styles.itemLeft}>
              <Text style={styles.itemIcon}>💼</Text>
              <Text style={styles.itemText}>{item}</Text>
            </View>
            {/* Thêm dấu </View> bị thiếu ở đây */}
            <View style={styles.radioOutline}>
              <View style={index === 3 || index === 4 ? styles.radioChecked : null} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.saveBtn}
        onPress={() => step === 1 ? setStep(2) : setScreen('main')}

      >
        <Text style={styles.saveBtnText}>Lưu</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );

  return step === 1
    ? renderSelection("Ngành nghề", categories)
    : renderSelection("Loại hình", jobTypes);
};

//////////////////////////
const MainTabNavigation = ({ setScreen,setMenuVisible }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [tab, setTab] = useState(false);


  const renderContent = () => {
    switch (activeTab) {

      case 'home':
        return (
          <ScrollView style={styles.homeContainer} showsVerticalScrollIndicator={false}>
            {/* Header chào hỏi */}
            <View style={styles.homeHeader}>
              <View>
                <Text style={styles.greetingText}>Xin Chào !</Text>
                <Text style={styles.profileName}>Nguyen Thanh Hieu</Text>
              </View>
              
          <View style={styles.avatarRedSmall} />
         
              <View style={styles.avatarContainer}>
               <TouchableOpacity onPress={() => setMenuVisible(true)}>
                <Image source={{ uri: 'https://i.pravatar.cc/100' }} style={styles.avatarImage} />
                </TouchableOpacity>
                <View style={styles.onlineDot} />
                
              </View>
            </View>

            {/* Thanh tìm kiếm và Lọc */}
            <View style={styles.searchRow}>
              <View style={styles.searchBox}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput style={styles.searchInput} placeholder="Tìm kiếm công việc hoặc..." />
              </View>
              <TouchableOpacity style={styles.filterBtn}>
                <Text style={styles.filterIcon}>⚙️</Text>
              </TouchableOpacity>
            </View>

            {/* Công việc nổi bật (Thẻ ngang) */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Các công việc nổi bật</Text>
              <TouchableOpacity><Text style={styles.viewMore}>Xem Thêm</Text></TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredList}>
              <TouchableOpacity style={[styles.featuredCard, { backgroundColor: '#FFB300' }]}
                onPress={() => setScreen('job_detail')} >
                <View style={styles.cardHeader}>
                  <View style={styles.companyLogo}><Text style={{ fontWeight: 'bold' }}>G</Text></View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.cardJobTitle}>Product Designer</Text>
                    <Text style={styles.cardCompany}>Google</Text>
                  </View>
                  <Text style={styles.bookmarkIcon}>🔖</Text>
                </View>
                <View style={styles.tagRow}>
                  {['Design', 'Full-Time', 'Junior'].map((tag, i) => (
                    <View key={i} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>
                  ))}
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardSalaryText}>2B/năm</Text>
                  <Text style={styles.cardLocationText}>Da Nang, VietNam</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.featuredCard, { backgroundColor: '#800080', marginLeft: 15 }]}>
                {/* Thẻ thứ 2 mẫu thiết kế */}
              </TouchableOpacity>
            </ScrollView>

            {/* Công việc đề xuất (Lưới 2 cột) */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Các công việc được đề xuất</Text>
              <TouchableOpacity><Text style={styles.viewMore}>Xem Thêm</Text></TouchableOpacity>
            </View>

            <View style={styles.suggestedGrid}>
              <TouchableOpacity 
                onPress={() => setScreen('job_detail')} >
              <View style={[styles.suggestCard, { backgroundColor: '#FFF0F5' }]}>
                <View style={styles.miniLogo}><Text>🏀</Text></View>
                <Text style={styles.suggestJobTitle}>UX Designer</Text>
                <Text style={styles.suggestCompany}>Dribbble</Text>
                <Text style={styles.suggestSalary}>900tr/năm</Text>
              </View>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => setScreen('job_detail')} >
              <View style={[styles.suggestCard, { backgroundColor: '#F0F8FF' }]}>
                <View style={styles.miniLogo}><Text style={{ color: '#1877F2', fontWeight: 'bold' }}>f</Text></View>
                <Text style={styles.suggestJobTitle}>UX Designer</Text>
                <Text style={styles.suggestCompany}>Facebook</Text>
                <Text style={styles.suggestSalary}>900tr/năm</Text>
              </View>
                </TouchableOpacity>
            </View>
          </ScrollView>
        )
      case 'messages':
        if (tab === 'chat_detail') {
          return <ChatDetailScreen onBack={() => setTab('messages')} />;
        } else {
          return (
            <View style={{ flex: 1, backgroundColor: '#FFF' }}>
              {/* Header đúng theo thiết kế */}
              <View style={styles.msgHeader}>
                <Text style={styles.msgTitle}>Messages</Text>
                <View style={styles.msgHeaderIcons}>
                  <TouchableOpacity><Text style={{ fontSize: 24 }}>🔍</Text></TouchableOpacity>
                  <TouchableOpacity style={{ marginLeft: 20 }}><Text style={{ fontSize: 24, color: '#FFB300' }}>📝</Text></TouchableOpacity>
                </View>
              </View>

              <ScrollView
                style={styles.msgContainer}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }} // Tránh bị TabBar che
              >
                {/* Thanh tìm kiếm */}
                <View style={styles.msgSearchBox}>
                  <Text style={{ marginRight: 10, color: '#AAA', fontSize: 18 }}>🔍</Text>
                  <TextInput
                    placeholder="Tìm kiếm cuộc trò chuyện"
                    style={{ flex: 1, height: 40 }}
                    placeholderTextColor="#AAA"
                  />
                </View>

                {/* Nhóm: Các công ty */}
                <Text style={styles.msgSectionLabel}>Các công ty</Text>
                {[
                  { name: 'FaceBook', logo: 'f', color: '#1877F2', sub: 'Bạn có sẵn sàng cho một cuộc...', time: '11:45 am', badge: 4 },
                  { name: 'HP', logo: 'hp', color: '#0096D6', sub: 'Chúng tôi đang mong đợi để...', time: '11:45 am', badge: 1 },
                  { name: 'Spotify', logo: 'S', color: '#1ED760', sub: 'Bạn có sẵn sàng cho một cuộc phỏng...', time: '11:45 am', badge: null },
                ].map((item, idx) => (
                  <TouchableOpacity
                    key={`co-${idx}`}
                    style={styles.msgItem}
                    onPress={() => setTab('chat_detail')} // CHỖ CẦN THÊM: Chuyển sang màn hình chat chi tiết
                  >
                    <View style={[styles.msgLogoCircle, { backgroundColor: item.color }]}>
                      <Text style={styles.msgLogoText}>{item.logo}</Text>
                    </View>
                    <View style={styles.msgItemBody}>
                      <Text style={styles.msgItemName}>{item.name}</Text>
                      <Text style={styles.msgItemSnippet} numberOfLines={1}>{item.sub}</Text>
                    </View>
                    <View style={styles.msgItemRight}>
                      <Text style={styles.msgItemTime}>{item.time}</Text>
                      {item.badge && (
                        <View style={styles.msgBadge}><Text style={styles.msgBadgeText}>{item.badge}</Text></View>
                      )}
                    </View>

                  </TouchableOpacity>
                ))}

                {/* Nhóm: Tin nhắn cá nhân */}
                <Text style={[styles.msgSectionLabel, { marginTop: 25 }]}>Tin nhắn cá nhân</Text>
                {[
                  { name: 'Hiếu', char: 'H', color: '#FFB300', sub: 'Chúng tôi đang tìm kiếm một nh...', badge: 7 },
                  { name: 'Sĩ', char: 'S', color: '#FF7043', sub: 'Tôi đã kiểm tra hồ sơ của bạn. ...', badge: 2 },
                  { name: 'Thiện', char: 'T', color: '#42A5F5', sub: 'Bạn có sẵn sàng cho một cuộc ph.........', badge: null },
                  { name: 'Thuận', char: 'Th', color: '#AB47BC', sub: 'Bạn có sẵn sàng cho một cuộc phỏ.........', badge: null },
                ].map((item, idx) => (
                  <TouchableOpacity key={`per-${idx}`} style={styles.msgItem}>
                    <View style={[styles.msgLogoCircle, { backgroundColor: item.color }]}>
                      <Text style={styles.msgLogoText}>{item.char}</Text>
                    </View>
                    <View style={styles.msgItemBody}>
                      <Text style={styles.msgItemName}>{item.name}</Text>
                      <Text style={styles.msgItemSnippet} numberOfLines={1}>{item.sub}</Text>
                    </View>
                    <View style={styles.msgItemRight}>
                      <Text style={styles.msgItemTime}>11:45 am</Text>
                      {item.badge && (
                        <View style={styles.msgBadge}><Text style={styles.msgBadgeText}>{item.badge}</Text></View>
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )
        }
      case 'history':
        return (
          <View style={{ flex: 1, backgroundColor: '#FFF' }}>
            {/* Header */}
            <View style={styles.histHeader}>
              <TouchableOpacity><Text style={{ fontSize: 24 }}>←</Text></TouchableOpacity>
              <Text style={styles.histHeaderTitle}>Lịch sử ứng tuyển</Text>
              <View style={styles.histRedCircle}>
                <Text style={{ color: '#FFF', fontSize: 10 }}>Logo</Text>
              </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
              {/* Tiêu đề tổng số job */}
              <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
                <Text style={styles.histMainTitle}>Bạn đã ứng tuyển 48 job</Text>
              </View>

              {/* Bộ lọc 6 màn hình - Cuộn ngang */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterWrapper}
                contentContainerStyle={{ paddingRight: 40 }}
              >
                {['Tất cả', 'Ứng tuyển', 'Từ chối', 'Duyệt', 'Xem xét', 'Hoàn thành'].map((filter) => (
                  <TouchableOpacity
                    key={filter}
                    onPress={() => setActiveFilter(filter)}
                    style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
                  >
                    <Text style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}>
                      {filter}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Danh sách Job Card */}
              <View style={{ paddingHorizontal: 20 }}>
                <JobHistoryCard
                  logo="S" color="#1ED760"
                  title="UX Intern" company="Spotify"
                  salary="900$/năm" location="Da Nang, VN"
                  status="Từ chối" statusColor="#FF5C5C" statusBg="#FFEBEB"
                  type="Full-Time"
                />
                <JobHistoryCard
                  logo="W" color="#21759B"
                  title="UX Designer" company="Wordpress"
                  salary="900$/năm" location="Ha Noi, VN"
                  status="Đã ứng tuyển" statusColor="#5C9DFF" statusBg="#E6F0FF"
                  type="Full-Time"
                />
                <JobHistoryCard
                  logo="f" color="#1877F2"
                  title="Product Designer" company="Facebook"
                  salary="900$/năm" location="TP. Hồ Chí Minh, VN"
                  status="Duyệt" statusColor="#00C566" statusBg="#E6F9F0"
                  type="Full-Time"
                />
              </View>
            </ScrollView>
          </View>
        )
      case 'notifications':
        return (
          <View style={{ flex: 1, backgroundColor: '#FFF' }}>
            {/* Header Thông báo */}
            <View style={styles.notifHeader}>
              <TouchableOpacity style={styles.backButton}>
                <Text style={{ fontSize: 24 }}>←</Text>
              </TouchableOpacity>
              <Text style={styles.notifHeaderTitle}>Thông báo</Text>
              <View style={{ width: 40 }} />
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }} // Giảm paddingBottom để tránh đẩy nội dung lạ
            >
              <Text style={styles.notifSectionLabel}>Hoạt động mới</Text>
              <NotifItem
                logo="F" color="#1DB954"
                content="Fiverr muốn phỏng vấn cuối cùng bạn, nơi trưởng phòng nhân sự sẽ gặp bạn!"
                time="12 phút trước" isUnread={true}
              />
              <NotifItem
                logo="M" color="#F22F46"
                content="Macdonald muốn liên hệ với bạn trong vòng 24 giờ với sự chuẩn bị phù hợp"
                time="47 phút trước" isUnread={true}
              />

              <View style={styles.sectionHeaderRow}>
                <Text style={styles.notifSectionLabel}>Ứng dụng</Text>
                <TouchableOpacity><Text style={styles.seeMoreText}>Xem Thêm</Text></TouchableOpacity>
              </View>
              <NotifItem
                logo="B" color="#000"
                content="Đơn đăng ký của bạn đã được gửi thành công tới BMW. Bạn có thể kiểm tra trạng thái tại đây."
                time="1 giờ trước"
              />

              <View style={styles.sectionHeaderRow}>
                <Text style={styles.notifSectionLabel}>Phỏng vấn</Text>
                <TouchableOpacity><Text style={styles.seeMoreText}>Xem Thêm</Text></TouchableOpacity>
              </View>
              <NotifItem
                logo="b" color="#E01E3C"
                content="Chúc mừng! Beats thích hồ sơ của bạn và muốn phỏng vấn bạn."
                time="4 giờ trước"
              />
              <NotifItem
                logo="Bē" color="#053EFF"
                content="Chúc mừng! Bạn đã vượt qua vòng đầu tiên trên Behance. Hãy chuẩn bị cho vòng tiếp theo!"
                time="6 giờ trước"
              />
            </ScrollView>
          </View>
        ); // Kết thúc case ở đây, không viết thêm NotifItem bên trong switch
    }
  };
  const NotifItem = ({ logo, color, content, time, isUnread }) => (
    <TouchableOpacity style={styles.notifItem}>
      <View style={[styles.notifLogoCircle, { backgroundColor: color }]}>
        <Text style={styles.notifLogoText}>{logo}</Text>
      </View>
      <View style={styles.notifContentBody}>
        <Text style={styles.notifContentText} numberOfLines={3}>
          {content}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
          <Text style={styles.notifTimeText}>{time}</Text>
          {/* Fix lỗi số 0: Sử dụng so sánh Boolean rõ ràng */}
          {isUnread === true && <View style={styles.unreadDot} />}
        </View>
      </View>
    </TouchableOpacity>
  )
  const JobHistoryCard = ({ logo, color, title, company, salary, location, status, statusColor, statusBg, type }) => (
    <View style={styles.jobCard}>
      <View style={styles.jobCardTop}>
        <View style={[styles.jobLogo, { backgroundColor: color }]}>
          <Text style={{ color: '#FFF', fontWeight: 'bold' }}>{logo}</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 15 }}>
          <Text style={styles.jobTitleText}>{title}</Text>
          <Text style={styles.jobSubText}>{company} • {location}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.jobSalary}>{salary}</Text>
          <Text style={styles.jobSubText}>{type}</Text>
        </View>
      </View>

      <View style={styles.jobCardBottom}>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
      </View>
    </View>
  )
  return (
    // Dùng View thay vì SafeAreaView ở ngoài cùng để lấp đầy 100% chiều cao
    <View style={{ flex: 1, backgroundColor: '#FFF' }}>
      <StatusBar barStyle="dark-content" />

      {/* Vùng nội dung chính */}
      <View style={{ flex: 1 }}>
        {renderContent()}
      </View>

      {/* Thanh Tab Bar cố định ở đáy màn hình */}
      <View style={styles.bottomTab}>
        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('home')}>
          <Text style={{ color: activeTab === 'home' ? '#FFB300' : '#CCC', fontSize: 24 }}>🏠</Text>
          {activeTab === 'home' && <View style={styles.activeDot} />}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('messages')}>
          <Text style={{ color: activeTab === 'messages' ? '#FFB300' : '#CCC', fontSize: 24 }}>✉️</Text>
          {activeTab === 'messages' && <View style={styles.activeDot} />}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('history')}>
          <Text style={{ color: activeTab === 'history' ? '#FFB300' : '#CCC', fontSize: 24 }}>🕒</Text>
          {activeTab === 'history' && <View style={styles.activeDot} />}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('notifications')}>
          <Text style={{ color: activeTab === 'notifications' ? '#FFB300' : '#CCC', fontSize: 24 }}>⊞</Text>
          {activeTab === 'notifications' && <View style={styles.activeDot} />}
        </TouchableOpacity>
      </View>
    </View>
  )
};
const ChatDetailScreen = ({ onBack }) => {
  const messages = [
    { id: '1', text: "Chào công ty, tôi muốn ứng tuyển", time: "14:58", isMe: true },
    { id: '2', text: "Chào em, hãy nêu ngắn gọn lý do tại sao chúng tôi nên chọn em thay vì hàng chục ứng viên ngoài kia?", time: "15:02", isMe: false },
    { id: '3', text: "Dạ, ngoài những kỹ năng chuyên môn như trong CV, em có hai thứ: Sự thích nghi nhanh và Tư duy giải quyết vấn đề. Em không chỉ đến đây để làm việc, mà để giúp công ty tối ưu hóa quy trình hiện tại.", time: "15:03", isMe: true },
    { id: '4', text: "Khá tốt. Em có câu hỏi nào cho chúng tôi không?", time: "15:16", isMe: false },
    { id: '5', text: "Em muốn biết: \"Thành công đối với vị trí này trong 6 tháng tới được định nghĩa như thế nào trong mắt anh/chị?\"", time: "", isMe: true },
  ];

  return (
    <View style={styles.chatContainer}>
      {/* Header chuẩn thiết kế */}
      <View style={styles.chatHeader}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backText}>{"< 12"}</Text>
          </TouchableOpacity>
          <View style={styles.headerAvatar}>
            <Text style={styles.avatarLetter}>f</Text>
            <View style={styles.onlineBadge} />
          </View>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.headerName}>FACEBOOK</Text>
              <View style={styles.verifiedCheck}>
                <Text style={{ color: '#FFF', fontSize: 8 }}>✓</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity><Text style={styles.headerIcon}>📹</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.headerIcon}>📞</Text></TouchableOpacity>
        </View>
      </View>

      {/* Danh sách tin nhắn */}
      <ScrollView contentContainerStyle={styles.messageList}>
        {messages.map((item) => (
          <View key={item.id} style={[styles.bubbleWrapper, item.isMe ? styles.meWrapper : styles.otherWrapper]}>
            <View style={[styles.bubble, item.isMe ? styles.bubbleMe : styles.bubbleOther]}>
              <Text style={styles.bubbleText}>{item.text}</Text>
              {item.time !== "" && (
                <View style={styles.bubbleFooter}>
                  <Text style={styles.timeText}>{item.time}</Text>
                  {item.isMe && <Text style={styles.checkMark}> ✓</Text>}
                </View>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input Bar đáy màn hình */}
      <View style={styles.chatInputContainer}>
        <TouchableOpacity><Text style={styles.inputPlus}>+</Text></TouchableOpacity>
        <View style={styles.inputField}>
          <View style={{ flex: 1 }} />
          <TouchableOpacity><Text style={styles.inputIconSmall}>📄</Text></TouchableOpacity>
        </View>
        <TouchableOpacity><Text style={styles.inputIcon}>📷</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.inputIcon}>🎙️</Text></TouchableOpacity>
      </View>
    </View>
  );
};
const JobDetailScreen = ({ setScreen, onBack }) => {
  return (
    <View style={styles.detailContainer}>
      {/* Header chuẩn thiết kế */}
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>{"<"}</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.bookmarkIcon}>🔖</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Phần thông tin công ty */}
        <View style={styles.companySection}>
          <View style={styles.fbLogoCircle}>
            <Text style={styles.fbLetterDetail}>f</Text>
          </View>
          <Text style={styles.jobTitleDetail}>UX Designer</Text>
          <Text style={styles.companyNameDetail}>Facebook</Text>
        </View>

        {/* Các thẻ Tag màu cam */}
        <View style={styles.tagWrapper}>
          <View style={styles.orangeTag}><Text style={styles.orangeTagText}>Design</Text></View>
          <View style={styles.orangeTag}><Text style={styles.orangeTagText}>Full-Time</Text></View>
          <View style={styles.orangeTag}><Text style={styles.orangeTagText}>Junior</Text></View>
        </View>

        {/* Lương và Địa điểm */}
        <View style={styles.salaryRow}>
          <Text style={styles.salaryVal}>900tr/năm</Text>
          <Text style={styles.locationVal}>Da nang, Viet Nam</Text>
        </View>

        {/* Menu Tab giả */}
        <View style={styles.detailTabs}>
          <Text style={[styles.detailTabItem, styles.activeTab]}>Mô tả</Text>
          <Text style={styles.detailTabItem}>Yêu cầu</Text>
          <Text style={styles.detailTabItem}>Giới thiệu</Text>
          <Text style={styles.detailTabItem}>Đánh giá</Text>
        </View>

        {/* Nội dung mô tả */}
        <View style={styles.contentPadding}>
          <Text style={styles.descParagraph}>
            Chúng tôi là đội ngũ tạo ra tất cả các sản phẩm của Facebook được hàng tỷ người trên thế giới sử dụng. Muốn xây dựng các tính năng mới và cải thiện các sản phẩm hiện có như Messenger, Video, Nhóm, Bảng tin, Tìm kiếm và nhiều hơn nữa?
          </Text>
          <Text style={styles.descTitleDetail}>Trách nhiệm:</Text>
          <Text style={styles.descParagraph}>
            Phát triển ứng dụng web/di động toàn diện với nhiều ngôn ngữ lập trình. Tạo ra các sản phẩm và tính năng dành cho người tiêu dùng bằng ngôn ngữ lập trình nội bộ Hack. Triển khai giao diện web hoặc di động bằng XHTML, CSS và JavaScript.
          </Text>
        </View>
      </ScrollView>

      {/* Nút Đăng ký ngay cố định dưới cùng */}
      <TouchableOpacity style={styles.btnApplyNow}
        onPress={() => setScreen('apply_form')}>
        <Text style={styles.btnApplyText}>Đăng ký ngay</Text>
      </TouchableOpacity>
    </View>
  );
};
const ApplyFormScreen = ({ setScreen, onBack }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}><Text style={styles.backArrow}>{"<"}</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Đăng ký</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Job Mini Info */}
        <View style={styles.miniJobInfo}>
          <View style={styles.logoFBBlue}><Text style={styles.fbLetterSmall}>f</Text></View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.jobNameSmall}>UX Designer</Text>
            <Text style={styles.companyNameSmall}>Facebook</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.salarySmall}>900tr/năm</Text>
            <Text style={styles.locationSmall}>Da Nang, VN</Text>
          </View>
        </View>

        {/* Section: Chọn hồ sơ */}
        <Text style={styles.sectionTitle}>Chọn hồ sơ</Text>
        <View style={styles.row}>
          <View style={[styles.resumeCard, styles.cardActive]}>
            <View style={styles.checkCircleActive}><Text style={styles.checkText}>✓</Text></View>
            <View style={styles.avatarRed} />
            <Text style={styles.resumeName}>NguyenThanhHieu</Text>
            <Text style={styles.resumePos}>UX Designer <Text style={{ color: '#3B82F6' }}>✓</Text></Text>
          </View>
          <View style={styles.resumeCard}>
            <View style={styles.checkCircleInactive} />
            <View style={styles.avatarRed} />
            <Text style={styles.resumeName}>NguyenThanhHieu</Text>
            <Text style={styles.resumePos}>Product Designer <Text style={{ color: '#3B82F6' }}>✓</Text></Text>
          </View>
        </View>

        {/* PHẦN SỬA ĐỔI: Chọn sơ yếu lý lịch (Tag trên, Tên dưới) */}
        <Text style={styles.sectionTitle}>Chọn sơ yếu lý lịch</Text>
        <View style={styles.row}>
          <View style={styles.cvCard}>
            <View style={styles.checkCircleActiveSmall}><Text style={styles.checkTextSmall}>✓</Text></View>
            {/* Tag nằm trên */}
            <View style={[styles.tagBadge, { backgroundColor: '#E67E22' }]}>
              <Text style={styles.tagTextWhite}>UX Designer</Text>
            </View>
            {/* Tên nằm dưới */}
            <Text style={styles.cvCandidateName}>NguyenThanhHieu</Text>
          </View>

          <View style={styles.cvCard}>
            <View style={styles.checkCircleInactiveSmall} />
            <View style={[styles.tagBadge, { backgroundColor: '#FF7675' }]}>
              <Text style={styles.tagTextWhite}>Product Designer</Text>
            </View>
            <Text style={styles.cvCandidateName}>NguyenThanhHieu</Text>
          </View>
        </View>

        {/* Thư xin việc & Upload */}
        <Text style={styles.sectionTitle}>Thư xin việc kèm theo (tùy chọn)</Text>
        <View style={styles.row}>
          <TextInput placeholder="Viết thư xin việc..." multiline style={styles.textArea} />
          <TouchableOpacity style={styles.uploadBox}>
            <Text style={{ fontSize: 24 }}>📤</Text>
            <Text style={styles.uploadText}>Upload PDF</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Nút Đăng ký (Sáng lên nhờ sử dụng setScreen) */}
      <TouchableOpacity style={styles.btnGold} onPress={() => setScreen('apply_success')}>
        <Text style={styles.btnGoldText}>Đăng ký ngay</Text>
      </TouchableOpacity>
    </View>
  );
};
const ApplySuccessScreen = ({ setScreen }) => {
  return (
    <View style={styles.successContainer}>
      {/* Hình minh họa (Dùng Image nếu bạn đã có file, ở đây dùng View giả lập) */}
      <View style={styles.illustrationSpace}>
        <Text style={{ fontSize: 100 }}>🎉</Text>
      </View>

      <Text style={styles.successTitle}>Thành công</Text>

      <Text style={styles.successSubText}>
        Bạn đã nộp đơn thành công vào vị trí{"\n"}Thực tập sinh UX tại Spotify
      </Text>

      {/* Nút màu vàng: Theo dõi công việc */}
      <TouchableOpacity
        style={styles.btnGoldFull}
        onPress={() => setScreen('apply_status')}
      >
        <Text style={styles.btnTextWhite}>Theo dõi công việc</Text>
      </TouchableOpacity>

      {/* Nút màu trắng: Liên hệ */}
      <TouchableOpacity
        style={styles.btnWhiteOutline}
        onPress={() => setScreen('main')}
      >
        <Text style={styles.btnTextOrange}>Trở về trang chủ</Text>
      </TouchableOpacity>
    </View>
  );
};
const ApplyStatusScreen = ({ onBack }) => {
  // Dữ liệu timeline bám sát thiết kế
  const steps = [
    { title: 'Thư mời nhận việc', time: 'Not yet', status: 'upcoming', icon: '🏆' },
    { title: 'Xem xét lần cuối', time: 'Not yet', status: 'upcoming' },
    { title: 'Phỏng vấn nhân sự cuối cùng', time: 'Not yet', status: 'upcoming' },
    { title: 'Phỏng vấn kỹ thuật', time: 'Not yet', status: 'upcoming' },
    { title: 'Phỏng vấn sàn lọc', time: 'Not yet', status: 'upcoming' },
    { title: 'Đã được đội ngũ Facebook xem xét', time: 'Not yet', status: 'upcoming' },
    { title: 'Đã nộp đơn ứng tuyển', time: '17/05/26  11:00 sa', status: 'completed' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}><Text style={styles.backBtn}>{"<"}</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết công việc đã ứng tuyển</Text>
        <View style={{ width: 20 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Job Info Card */}
        <View style={styles.jobBrief}>
          <View style={styles.fbIconCircle}><Text style={styles.fbLetter}>f</Text></View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={styles.jobName}>UX Designer</Text>
            <Text style={styles.companyName}>Facebook</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.salary}>900tr/năm</Text>
            <Text style={styles.location}>Da Nang, VN</Text>
          </View>
        </View>

        <Text style={styles.timelineTitle}>Theo dõi đơn ứng tuyển</Text>

        {/* Timeline List */}
        <View style={styles.timelineContainer}>
          {steps.map((item, index) => (
            <View key={index} style={styles.stepRow}>
              {/* Cột trái: Vòng tròn và Đường nối */}
              <View style={styles.leftColumn}>
                <View style={[
                  styles.circle,
                  item.status === 'completed' ? styles.circleActive : styles.circleInactive
                ]}>
                  {item.status === 'completed' ? <Text style={styles.checkMark}>✓</Text> : (item.icon ? <Text style={{ fontSize: 10 }}>{item.icon}</Text> : <View style={styles.innerDot} />)}
                </View>
                {index !== steps.length - 1 && <View style={[styles.line, item.status === 'completed' ? styles.lineSolid : styles.lineDashed]} />}
              </View>

              {/* Cột phải: Nội dung văn bản */}
              <View style={styles.rightColumn}>
                <Text style={[styles.stepTitle, item.status === 'upcoming' && styles.textMuted]}>{item.title}</Text>
                <Text style={styles.stepTime}>{item.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
const UserMenu = ({ visible, onClose, setScreen }) => {
  // Hàm xử lý đăng xuất chuyên biệt
  const handleLogout = () => {
    onClose();      // Đóng Menu trước
    setScreen('login'); // Chuyển trạng thái screen về login
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.3)' }}>
        <View style={{ width: '75%', backgroundColor: '#FFF', padding: 25, paddingTop: 50 }}>
          
          {/* Nút X đóng menu - Căn phải chuẩn thiết kế */}
          <TouchableOpacity onPress={onClose} style={{ alignSelf: 'flex-end', marginBottom: 10 }}>
            <Text style={{ fontSize: 24, color: '#333' }}>✕</Text>
          </TouchableOpacity>

          {/* Profile Section */}
          <View style={{ alignItems: 'center', marginBottom: 35 }}>
            {/* Vòng tròn Avatar chứa logo đỏ */}
            <View style={{ 
              width: 100, height: 100, borderRadius: 50, 
              borderWidth: 1.5, borderColor: '#EEE', 
              justifyContent: 'center', alignItems: 'center',
              overflow: 'hidden', marginBottom: 15
            }}>
              
              <Image 
                source={{ uri: 'https://i.ibb.co/VWV3B6d/logo-red.png' }} // Thay bằng ảnh logo của bạn
                style={{ width: 80, height: 80, resizeMode: 'contain' }} 
              />
            </View>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#000' }}>Nguyen Thanh Hieu</Text>
            <Text style={{ fontSize: 14, color: '#888', marginTop: 4 }}>
              UX Designer <Text style={{ color: '#3498DB' }}>●</Text> {/* Huy hiệu tích xanh */}
            </Text>
            <TouchableOpacity><Text style={{ color: '#3498DB', marginTop: 10, fontSize: 15 }}>View Profile</Text></TouchableOpacity>
          </View>

          {/* Danh sách mục - Thêm đầy đủ icon theo ảnh */}
          <View style={{ marginTop: 10 }}>
            <MenuRow icon="ⓘ" label="Thông tin cá nhân" onPress={() => { onClose(); setScreen('main'); }} />
            <MenuRow icon="📋" label="Đề xuất" />
            <MenuRow icon="📄" label="Hồ sơ và sơ yếu lý lịch" />
            <MenuRow icon="💼" label="Danh mục" />
            <MenuRow icon="🔖" label="Lưu" />
            <MenuRow icon="⚙️" label="Cài đặt" />
            
            {/* Nút Đăng xuất - Màu đỏ */}
            <TouchableOpacity 
              style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 15 }} 
              onPress={handleLogout}
            >
              <Text style={{ fontSize: 18, color: '#FF3B30', width: 35 }}>↪️</Text>
              <Text style={{ fontSize: 16, color: '#FF3B30', fontWeight: '500' }}>Đăng xuất</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Vùng bấm bên phải để đóng menu nhanh */}
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} activeOpacity={1} />
      </View>
    </Modal>
  );
};

// Component con để giữ cấu trúc Row sạch sẽ
const MenuRow = ({ icon, label, onPress }) => (
  <TouchableOpacity 
    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 15 }} 
    onPress={onPress}
  >
    <Text style={{ fontSize: 18, color: '#666', width: 35 }}>{icon}</Text>
    <Text style={{ fontSize: 16, color: '#333' }}>{label}</Text>
  </TouchableOpacity>
);

const EmployerDashboard = ({ setScreen }) => {
  const [currentTab, setCurrentTab] = useState('home'); // 'home' hoặc 'jobs'
  const [jobSubTab, setJobSubTab] = useState('list');
  const [isMenuVisible, setMenuVisible] = useState(false);
  const renderCreateJobForm = () => (
  <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
    
    {/* Phần 1: Thông tin công việc */}
    <View style={styles.formSectionHeader}>
      <Text style={styles.formSectionTitle}>Thông tin công việc</Text>
      <Text style={{ color: '#FFB300' }}>⌄</Text>
    </View>
    
    <FormInput label="Chức danh công việc:" placeholder="VD: UI/UX Designer" />
    <FormInput label="Hạn chót nộp đơn:" placeholder="Chọn ngày" isDate />
    <FormInput label="Mức lương:" placeholder="$1000" />
    <FormInput label="Loại công việc:" placeholder="Full-time / Part-time" />
    <FormInput label="Hình thức làm việc:" placeholder="Remote, Hybrid..." />
    <FormInput label="Danh mục công việc:" placeholder="IT, Education..." />
    <FormInput label="Ca làm việc:" placeholder="Sáng, Chiều, Đêm" />
    <FormInput label="Khu vực làm việc:" placeholder="Địa chỉ cụ thể" />

    {/* Phần 2: Yêu cầu công việc */}
    <View style={[styles.formSectionHeader, { marginTop: 20 }]}>
      <Text style={styles.formSectionTitle}>Yêu cầu công việc</Text>
      <Text style={{ color: '#FFB300' }}>⌄</Text>
    </View>

    <FormTextArea label="Giáo dục:" placeholder="Yêu cầu bằng cấp..." />
    <FormTextArea label="Kinh nghiệm:" placeholder="Số năm kinh nghiệm..." />
    <FormTextArea label="Yêu cầu bổ sung:" placeholder="Tuổi, sở thích..." />
    <FormTextArea label="Trách nhiệm:" placeholder="Mô tả công việc hàng ngày..." />

    {/* Phần kỹ năng (Tags) */}
    <Text style={styles.inputLabel}>Kỹ năng & chuyên môn :</Text>
    <View style={styles.tagContainer}>
       <View style={styles.skillTag}><Text style={styles.tagText}>PI SQL ✕</Text></View>
       <View style={styles.skillTag}><Text style={styles.tagText}>Leadership Skill ✕</Text></View>
       <TouchableOpacity style={styles.addTagBtn}><Text style={{ color: 'white' }}>+</Text></TouchableOpacity>
    </View>

    <FormTextArea label="Lương thưởng & phúc lợi khác:" placeholder="Chế độ bảo hiểm, thưởng..." />

    {/* Nút Đăng Tin */}
    <TouchableOpacity style={styles.submitJobBtn} onPress={() => alert('Đã đăng tin thành công!')}>
      <Text style={styles.submitJobText}>Đăng tin</Text>
    </TouchableOpacity>
    
    <View style={{ height: 100 }} />
  </ScrollView>
);
  // --- MÀN HÌNH TRANG CHỦ (HÌNH 1) ---
  const renderHome = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {/* Header Vàng Bo Góc */}
      <View style={styles.headerYellow}>
        <View style={styles.headerIconsRow}>
          <View style={styles.iconWithBadge}>
            <Text style={styles.topIconText}>✉️</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>2</Text></View>
          </View>
          <Text style={styles.topIconText}>🔔</Text>
         <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Text style={styles.topIconText}>☰</Text>
        </TouchableOpacity>
        </View>
        <EmployerMenu 
        visible={isMenuVisible} 
        onClose={() => setMenuVisible(false)} 
        setScreen={setScreen} 
      />
        <View style={styles.profileRow}>
          <View style={styles.avatarCircle}>
             <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png' }} style={styles.fbLogoLarge} />
             <View style={styles.cameraIcon}><Text style={{fontSize: 10}}>📷</Text></View>
          </View>
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.companyNameText}>Facebook</Text>
            <Text style={styles.companyDetailText}>@dau.edu.vn</Text>
            <Text style={styles.companyDetailText}>+84 336926820</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>Dashboard</Text>
        
        {/* Card Thống Kê */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Thống kê</Text>
            <Text style={styles.chartYear}>2026-2027</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}><View style={[styles.dot, {backgroundColor: '#007AFF'}]} /><Text style={styles.legendText}>Số lượng click</Text></View>
            <View style={styles.legendItem}><View style={[styles.dot, {backgroundColor: '#2ECC71'}]} /><Text style={styles.legendText}>Số lượng ứng viên</Text></View>
          </View>
          
          <View style={styles.chartGrid}>
            <View style={styles.yAxis}>
              {['1k', '750', '500', '250', '0'].map((label, i) => <Text key={i} style={styles.yLabel}>{label}</Text>)}
            </View>
            <View style={styles.barContainer}>
              {[
                {m: 'Jan', h1: 70, h2: 45}, {m: 'Feb', h1: 85, h2: 70}, 
                {m: 'Mar', h1: 65, h2: 50}, {m: 'Apr', h1: 80, h2: 40},
                {m: 'May', h1: 95, h2: 60}, {m: 'Jun', h1: 95, h2: 45}
              ].map((item, i) => (
                <View key={i} style={styles.column}>
                  <View style={styles.bars}>
                    <View style={[styles.barGreen, {height: item.h2}]} />
                    <View style={[styles.barBlue, {height: item.h1}]} />
                  </View>
                  <Text style={styles.xLabel}>{item.m}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <JobMiniCard 
      title="UX/UI Designer" 
      applied="20" 
      salary="900tr/năm" 
      onPress={() => {
        setSelectedJob({ title: "UX/UI Designer", salary: "900tr/năm" }); // Lưu thông tin
        setScreen('job_detail'); // Chuyển sang trang chi tiết
      }}
    />

    <JobMiniCard 
      title="Mobile App Developer" 
      applied="18" 
      salary="800tr/năm" 
      onPress={() => {
        setSelectedJob({ title: "Mobile App Developer", salary: "800tr/năm" });
        setScreen('job_detail');
      }}
    />

    <JobMiniCard 
      title="Jr. UX/UI Designer" 
      applied="12" 
      salary="700tr/năm" 
      onPress={() => {
        setSelectedJob({ title: "Jr. UX/UI Designer", salary: "700tr/năm" });
        setScreen('job_detail');
      }}
    />
      </View>
    </ScrollView>
  );

  // --- MÀN HÌNH TUYỂN DỤNG (HÌNH 2) ---
  const renderJobs = () => (
    <View style={{flex: 1}}>
      <View style={styles.jobHeaderRow}>
        <Text style={styles.jobTopIcon}>🔔</Text>
        <Text style={styles.jobTopIcon}>☰</Text>
      </View>

      <View style={styles.subTabRow}>
        <TouchableOpacity style={[styles.subTabBtn, jobSubTab === 'list' && styles.subTabActive]} onPress={() => setJobSubTab('list')}>
          <Text style={[styles.subTabText, jobSubTab === 'list' && styles.subTextActive]}>Tin tuyển dụng</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.subTabBtn, jobSubTab === 'create' && styles.subTabActive]} onPress={() => setJobSubTab('create')}>
          <Text style={[styles.subTabText, jobSubTab === 'create' && styles.subTextActive]}>Tạo tin tuyển dụng</Text>
        </TouchableOpacity>
      </View>

      {/* Phần nội dung thay đổi ở đây */}
    {jobSubTab === 'list' ? (
      <ScrollView style={{ paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitleYellow}>Tin tuyển dụng</Text>
        <JobMainCard title="UX/UI Designer" applied="6" setScreen={setScreen} />
        <JobMainCard title="Mobile App Developer" applied="10" />
         <JobMainCard title="Mobile App Developer" applied="20" />
        
        <View style={{ height: 100 }} />
      </ScrollView>
    ) : (
      renderCreateJobForm() // Gọi hàm render Form tạo mới ở đây
    )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeContainer}>
      {currentTab === 'home' ? renderHome() : renderJobs()}
      
      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => setCurrentTab('home')} style={styles.navItem}>
          <Text style={[styles.navIcon, currentTab === 'home' && {color: '#FFB300'}]}>🏠</Text>
          {currentTab === 'home' && <View style={styles.navActiveLine} />}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setCurrentTab('jobs')} style={styles.navItem}>
          <Text style={[styles.navIcon, currentTab === 'jobs' && {color: '#FFB300'}]}>🏹</Text>
          {currentTab === 'jobs' && <View style={styles.navActiveLine} />}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
// --- CÁC COMPONENT CARD PHỤ ---
const JobMiniCard = ({ title, applied, salary ,onPress}) => (
  <TouchableOpacity style={styles.miniCard} onPress={onPress}>
  <View style={styles.miniCard}>
    <View style={styles.miniCardTop}>
       <View style={styles.miniLogoWrap}><Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png' }} style={styles.smallLogo} /><Text style={styles.fbText}> Facebook</Text></View>
       <Text style={styles.miniApplied}>Applied: <Text style={{color: '#FFB300'}}>{applied}</Text></Text>
    </View>
    <Text style={styles.miniTitle}>{title}</Text>
    <View style={styles.miniBottom}>
      <View><Text style={styles.miniDate}>💼 Full Time  🕒 Mar 31, 2026</Text><Text style={styles.miniDate}>📍 Tieu La, Hoa Cuong, TP. Da Nang</Text></View>
      <Text style={styles.miniSalary}>{salary}</Text>
    </View>
  </View>
  </TouchableOpacity>
);

const JobMainCard = ({ title, applied , setScreen}) => (
  <View style={styles.mainJobCard}>
    <View style={styles.mainCardTop}>
       <View style={styles.miniLogoWrap}><Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png' }} style={styles.smallLogo} /><Text style={styles.fbText}> Facebook</Text></View>
       <Text style={styles.mainApplied}>Applied: <Text style={{color: '#FFB300'}}>{applied}</Text></Text>
    </View>
    <Text style={styles.mainJobTitle}>{title}</Text>
    <Text style={styles.chaseText}>Chase Group</Text>
    <View style={styles.mainCardInfo}>
      <View>
        <Text style={styles.mainDetail}>💼 Full Time  🕒 Mar 31, 2024</Text>
        <Text style={styles.mainDetail}>📍 Tieu La, Hoa Cuong, TP. Da Nang</Text>
      </View>
      <View style={{alignItems: 'flex-end'}}>
        <TouchableOpacity style={styles.xemBtn} onPress={() => setScreen('applicant_list')}><Text style={styles.xemText}>Xem</Text></TouchableOpacity>
        <Text style={styles.mainSalary}>900tr/n</Text>
      </View>
    </View>
  </View>
);
  
const EmployerMenu = ({ visible, onClose, setScreen }) => {
  const handleLogout = () => {
    onClose();
    setScreen('login'); // Quay lại màn hình đăng nhập
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.menuOverlay}>
        <View style={styles.employerSidebar}>
          {/* Nút đóng */}
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>

          {/* Profile Nhà tuyển dụng */}
          <View style={styles.sideProfile}>
            <Image 
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png' }} 
              style={styles.sideAvatar} 
            />
            <Text style={styles.sideCompanyName}>FaceBook</Text>
            <Text style={styles.sideLoc}>DN, VN <Text style={{color: '#1877F2'}}>✓</Text></Text>
          </View>

          {/* Danh sách chức năng */}
          <View style={styles.sideMenuContent}>
            <MenuOption icon="ⓘ" title="Thông tin công ty" />
            <MenuOption icon="📄" title="Bài đăng" />
            <MenuOption icon="💬" title="Tin nhắn" />
            <MenuOption icon="🔔" title="Thông báo" />
            <MenuOption icon="⚙️" title="Cài đặt" />
            
            <TouchableOpacity style={styles.sideMenuItem} onPress={handleLogout}>
              <Text style={[styles.sideMenuIcon, {color: '#FF3B30'}]}>↪️</Text>
              <Text style={[styles.sideMenuText, {color: '#FF3B30'}]}>Đăng xuất</Text>
            </TouchableOpacity>
          </View>

          {/* Nút Go Premium */}
          <TouchableOpacity style={styles.premiumBtn}>
            <Text style={styles.premiumText}>🥇 Go Premium</Text>
          </TouchableOpacity>
        </View>
        
        {/* Vùng mờ để đóng menu */}
        <TouchableOpacity style={{flex: 1}} onPress={onClose} />
      </View>
    </Modal>
  );
};

const MenuOption = ({ icon, title }) => (
  <TouchableOpacity style={styles.sideMenuItem}>
    <Text style={styles.sideMenuIcon}>{icon}</Text>
    <Text style={styles.sideMenuText}>{title}</Text>
  </TouchableOpacity>
);
const FormInput = ({ label, placeholder, isDate }) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.inputLabel}>{label}</Text>
    <View style={styles.textInputBox}>
      <TextInput placeholder={placeholder} placeholderTextColor="#CCC" style={{ flex: 1 }} />
      {isDate && <Text>📅</Text>}
    </View>
  </View>
);

const FormTextArea = ({ label, placeholder }) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput 
      placeholder={placeholder} 
      multiline 
      numberOfLines={4} 
      style={styles.textAreaBox} 
      placeholderTextColor="#CCC"
    />
  </View>
);
const ApplicantList = ({ setScreen }) => {
  const applicants = [
    { id: '1', name: 'Nguyễn Thanh Hiếu', role: 'UX Designer', time: '5s', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Thiện', role: 'UX Designer', time: '1d', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Thuận', role: 'UX Designer', time: '1d', avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'Sĩ', role: 'UX Designer', time: '1d', avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'Nhật', role: 'UX Designer', time: '1d', avatar: 'https://i.pravatar.cc/150?u=5' },
    { id: '6', name: 'Liên', role: 'UX Designer', time: '1d', avatar: 'https://i.pravatar.cc/150?u=6' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header quay lại */}
      <View style={{ padding: 20 }}>
        <TouchableOpacity onPress={() => setScreen('employer_main')}>
          <Text style={{ fontSize: 24 }}>❮</Text>
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <Text style={{ color: '#FFB300', fontSize: 18, fontWeight: 'bold', marginBottom: 20 }}>
          Ứng viên apply
        </Text>

        <FlatList
          data={applicants}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.applicantCard}>
              <TouchableOpacity 
            style={styles.applicantCard} 
            onPress={() => setScreen('candidate_profile')} // CHUYỂN SANG CHI TIẾT
          >
              <Image source={{ uri: item.avatar }} style={styles.applicantAvatar} />
              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={{ fontWeight: 'bold', color: '#4267B2', fontSize: 16 }}>{item.name}</Text>
                <Text style={{ color: '#666', fontSize: 14 }}>{item.role}</Text>
              </View>
              <Text style={{ color: '#AAA', fontSize: 12 }}>{item.time}</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};
const ApplicantProfileDetail = ({ onBack, setScreen }) => {
  // Dữ liệu mock cho Timeline
  const timelineData = [
    { title: "Thư mời nhận việc", status: "Not yet", icon: "🥇", completed: false },
    { title: "Xem xét lần cuối", status: "Not yet", icon: "✓", completed: false },
    { title: "Phỏng vấn nhân sự cuối cùng", status: "Not yet", icon: "💬", completed: false },
    { title: "Phỏng vấn kỹ thuật", status: "Not yet", icon: "💬", completed: false },
    { title: "Phỏng vấn sàn lọc", status: "Not yet", icon: "💬", completed: false },
    { title: "Đã được đội ngũ Facebook xem xét", status: "Not yet", icon: "✓", completed: false },
    { title: "Đã nộp đơn ứng tuyển", status: "17/05/26 11:00 am", icon: "✓", completed: true }
  ];

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* 1. Header & Nút Quay lại */}
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backIconSimple}>❮</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.detailContent} showsVerticalScrollIndicator={false}>
        {/* 2. Tóm tắt hồ sơ (Sửa lại Avatar để không bị trắng) */}
        <View style={styles.profileSummary}>
          <View style={styles.avatarDiamondOuter}>
            <View style={styles.avatarDiamondInner}>
               {/* Thay bằng link ảnh người dùng thật để tránh lỗi hiển thị logo */}
               <Image 
                source={{ uri: 'https://i.pravatar.cc/300?u=hieu' }} 
                style={styles.diamondAvatar} 
               />
            </View>
          </View>
          <Text style={styles.candidateDetailName}>Nguyễn Thanh Hiếu</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.candidateRole}>UI Designer</Text>
            <Text style={{ color: '#1877F2', fontSize: 13, marginLeft: 5 }}>✓</Text>
          </View>
        </View>

        {/* 3. Nút hành động */}
        <View style={styles.actionButtonDetailRow}>
          {['Xem xét', 'Từ chối', 'Phỏng vấn', 'Nhận việc'].map((label, i) => (
            <TouchableOpacity key={i} style={styles.smallActionBtn}>
              <Text style={styles.smallActionBtnText}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 4. Section: Kinh nghiệm */}
        <SectionHeader title="Kinh nghiệm" action="Xem tất cả" />
        <CardItem>
          {/* Cập nhật logo Spotify ổn định */}
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/174/174872.png' }} style={styles.cardDetailLogo} />
          <View style={styles.cardDetailTextContainer}>
            <Text style={styles.cardTitle}>UX Intern</Text>
            <Text style={styles.cardCompany}>Spotify</Text>
            <Text style={styles.cardLocTime}>Da Nang, Viet Nam</Text>
          </View>
          <Text style={styles.cardYear}>2024-2026</Text>
        </CardItem>

        {/* 5. Section: Học vấn */}
        <SectionHeader title="Học vấn" action="Xem tất cả" />
        <CardItem>
          {/* Cập nhật logo trường học ổn định */}
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }} style={styles.cardDetailLogo} />
          <View style={styles.cardDetailTextContainer}>
            <Text style={styles.cardTitle}>ĐH Kiến Trúc Đà Nẵng</Text>
            <Text style={styles.cardUni}>CNTT | 3.8 GPA</Text>
            <Text style={styles.cardLocTime}>Da Nang</Text>
          </View>
          <Text style={styles.cardYear}>2022 - 2027</Text>
        </CardItem>

        {/* 6. Section: Hồ sơ (CV) */}
        <SectionHeader title="Hồ sơ (CV)" action="Thêm" />
        <CardItem>
          <View style={styles.cvThumbnail} />
          <View style={styles.cvTextContainer}>
             <View style={styles.cvBadge}><Text style={styles.cvBadgeText}>📄</Text></View>
             <Text style={styles.cvFileName}>HIEU_UIUX_CV.pdf</Text>
          </View>
          <View style={styles.pdfBadge}><Text style={styles.pdfBadgeText}>PDF</Text></View>
        </CardItem>

        {/* 7. Section: Theo dõi ứng tuyển */}
        <SectionHeader title="Theo dõi ứng tuyển" action="Thay đổi" />
        <View style={styles.timelineDetailContainer}>
          {timelineData.map((item, index) => (
            <TimelineItem key={index} {...item} isLast={index === timelineData.length - 1} />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// --- Các Component phụ hỗ trợ ---

const SectionHeader = ({ title, action }) => (
  <View style={styles.sectionHeaderRow}>
    <Text style={styles.detailSectionTitleBold}>{title}</Text>
    {action && <Text style={styles.detailSectionAction}>{action}</Text>}
  </View>
);

const CardItem = ({ children }) => (
  <View style={styles.detailCard}>
    {children}
  </View>
);

const TimelineItem = ({ title, status, icon, completed, isLast }) => (
  <View style={styles.timelineRow}>
    <View style={styles.timelineLineContainer}>
      {/* Icon hoặc dấu tích */}
      <View style={[styles.timelineIconCircle, completed && { borderColor: '#FFB300', borderWidth: 2 }]}>
        <Text style={[styles.timelineIconText, completed && { color: '#FFB300' }]}>{icon}</Text>
      </View>
      {/* Đường kẻ dọc */}
      {!isLast && <View style={styles.timelineLineVertical} />}
    </View>
    {/* Nội dung text */}
    <View style={styles.timelineDetailTextRow}>
      <Text style={[styles.timelineDetailTitleText, completed && { color: '#FFB300' }]}>{title}</Text>
      <Text style={styles.timelineDetailStatusText}>{status}</Text>
    </View>
  </View>
);
const styles = StyleSheet.create({

  menuItem: { paddingVertical: 15, borderBottomWidth: 0.5, borderBottomColor: '#EEE' },
  menuText: { fontSize: 15, color: '#333' },
  container: { flex: 1, backgroundColor: '#FFF', width: '100%' },
  slide: { width, height, overflow: 'hidden' },
  bgCircleTop: { position: 'absolute', top: -width * 0.3, left: -width * 0.2, width: width * 0.8, height: width * 0.8, borderRadius: width * 0.4, backgroundColor: '#FFF9C4', opacity: 0.5 },
  bgCircleBottom: { position: 'absolute', bottom: -width * 0.3, right: -width * 0.2, width: width * 0.8, height: width * 0.8, borderRadius: width * 0.4, backgroundColor: '#FFF9C4', opacity: 0.5 },
  splashContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoCircle: { width: 80, height: 80, backgroundColor: '#FFF', borderRadius: 20, justifyContent: 'center', alignItems: 'center', transform: [{ rotate: '15deg' }] },
  logoText: { fontSize: 50, fontWeight: 'bold', color: '#FFB300' },
  splashBrand: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 15 },
  onboardContent: { flex: 1, alignItems: 'center', justifyContent: 'space-between' },
  imageBox: { flex: 1, justifyContent: 'center' },
  img: { width: width * 0.7, height: width * 0.7 },
  textBox: { paddingHorizontal: 40, alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  desc: { fontSize: 14, textAlign: 'center', color: '#888', lineHeight: 22 },
  dotRow: { flexDirection: 'row', marginBottom: 20 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },
  footerOnboard: { width: '100%', paddingHorizontal: 30, paddingBottom: 50 },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  skip: { color: '#AAA', fontSize: 16 },
  btnNext: { backgroundColor: '#FFB300', paddingVertical: 12, paddingHorizontal: 35, borderRadius: 10 },
  btnNextText: { color: '#FFF', fontWeight: 'bold' },
  btnExplore: { backgroundColor: '#FFB300', paddingVertical: 15, borderRadius: 10, alignItems: 'center' },
  btnExploreText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },

  // --- LOGIN STYLES ---
  tabRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginVertical: 20,
    // Đảm bảo hàng này chiếm hết chiều rộng padding cho phép
    width: '100%', 
  },
  tabBtn: { 
    flex: 1, 
    height: 45, // Cố định chiều cao để không bị bóp méo
    borderRadius: 25, 
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 1,
  },
  // Nút đang được chọn (Theo ảnh image_f5224f là viền cam, nền trắng/nhạt)
  activeTab: { 
    backgroundColor: '#FFF', 
    borderColor: '#FFB300', 
    borderWidth: 2,
    elevation: 3, // Tạo độ nổi nhẹ
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    
  },
  // Nút chưa được chọn
  inactiveTab: { 
    backgroundColor: '#FFF', 
    borderColor: '#EEE', 
    marginLeft: 15, // Khoảng cách giữa 2 nút
    backgroundColor: '#FFB300'
  },
  activeTabText: { 
    color: '#FFB300', 
    fontWeight: 'bold',
    fontSize: 14 
  },
  inactiveTabText: { 
    color: '#AAA', 
    fontWeight: '500',
    fontSize: 14 
  },

  loginContainer: { flex: 1, backgroundColor: '#FFF', width: '100%' },
  backBtn: { padding: 20 },
  backIcon: { fontSize: 24, color: '#333' },
  loginContent: { paddingHorizontal: 30 },
  loginHeader: { fontSize: 26, fontWeight: 'bold', color: '#FFB300', marginBottom: 5 },
  loginSub: { color: '#888', marginBottom: 30 },
  //tabRow: { flexDirection: 'row', marginBottom: 25 },
  //tabBtn: { flex: 1, paddingVertical: 12, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  //activeTab: { backgroundColor: '#FFB300', elevation: 2 },
  //inactiveTab: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#FFB300', marginLeft: 10 },
  //activeTabText: { color: '#FFF', fontWeight: 'bold' },
  //inactiveTabText: { color: '#FFB300', fontWeight: 'bold' },
  inputGroup: { marginBottom: 20 },
  label: { fontWeight: 'bold', marginBottom: 8, color: '#333' },
  input: { backgroundColor: '#FFF', height: 50, borderRadius: 10, paddingHorizontal: 15, borderWidth: 1, borderColor: '#EEE' },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#EEE', borderRadius: 10 },
  forgotPass: { color: '#FFB300', textAlign: 'right', fontWeight: 'bold', marginBottom: 25 },
  loginBtn: { backgroundColor: '#FFB300', paddingVertical: 15, borderRadius: 10, alignItems: 'center' },
  loginBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  orSection: { flexDirection: 'row', alignItems: 'center', marginVertical: 30 },
  line: { flex: 1, height: 1, backgroundColor: '#EEE' },
  orText: { color: '#AAA', marginHorizontal: 10 },
  footerText: { textAlign: 'center', color: '#888' },
  signUpText: { color: '#FFB300', fontWeight: 'bold' },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  otpBox: { width: 45, height: 50, borderWidth: 1, borderColor: '#EEE', borderRadius: 8, backgroundColor: '#FAFAFA' },
  resendText: { textAlign: 'center', color: '#888', marginBottom: 30, fontSize: 13 },
  successCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#2ecc71', justifyContent: 'center', alignItems: 'center' },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkboxTick: {
    width: 20, height: 20, backgroundColor: '#2ecc71',
    borderRadius: 5, justifyContent: 'center', alignItems: 'center', marginRight: 10
  },
  checkboxText: { color: '#888', fontSize: 12, flex: 1, lineHeight: 18 },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2ecc71', // Màu xanh lá giống trong ảnh
    justifyContent: 'center',
    alignItems: 'center'
  },
  prefContainer: { flex: 1, backgroundColor: '#FFF', paddingHorizontal: 25 },
  prefHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  closeBtn: { fontSize: 24, color: '#333' },
  brandTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFB300' },
  prefContent: { flex: 1, marginTop: 40 },
  prefQuestion: { fontSize: 22, fontWeight: 'bold', color: '#000', marginBottom: 30, lineHeight: 30 },
  selectItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5'
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  itemText: { fontSize: 16, color: '#333', marginLeft: 10 },
  radioOutline: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#EEE', justifyContent: 'center', alignItems: 'center' },
  radioChecked: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#FFB300' },
  saveBtn: { backgroundColor: '#FFB300', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginBottom: 40 },
  saveBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  mainContent: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  headerHome: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  welcomeText: { color: '#AAA', fontSize: 14 },
  userName: { fontSize: 20, fontWeight: 'bold' },
  avatarMini: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#EEE' },
  searchBar: { backgroundColor: '#F5F5F5', padding: 12, borderRadius: 10, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 15 },
  featuredCard: { backgroundColor: '#FFB300', padding: 20, borderRadius: 20, height: 160 },
  cardJobTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  bottomTab: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 15, borderTopWidth: 1, borderTopColor: '#EEE' },
  //msgItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  //msgIcon: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#F0F0F0' },
  statusReject: { color: 'red', fontWeight: 'bold' },
  statusApprove: { color: 'green', fontWeight: 'bold' },
  historyCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#FAFAFA', borderRadius: 10, marginBottom: 10 },

  // Container chính phải chiếm trọn màn hình
  homeContainer: {
    flex: 1,
    width: width, // Đảm bảo chiều rộng lấp đầy màn hình
    paddingHorizontal: 20,
    backgroundColor: '#FFF'
  },

  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40, // Tăng lên để tránh đè vào tai thỏ/status bar
    marginBottom: 10
  },

  greetingText: { color: '#AAA', fontSize: 14 },
  profileName: { fontSize: 24, fontWeight: 'bold', color: '#333' }, // Tăng size cho tỉ lệ màn hình lớn

  avatarContainer: { position: 'relative' },
  avatarImage: { width: 55, height: 55, borderRadius: 27.5, backgroundColor: '#EEE' },
  onlineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FF4B4B',
    position: 'absolute',
    right: 0,
    top: 0,
    borderWidth: 2,
    borderColor: '#FFF'
  },

  searchRow: {
    flexDirection: 'row',
    marginTop: 25,
    alignItems: 'center',
    width: '100%'
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center'
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  filterBtn: {
    marginLeft: 12,
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 15,
    justifyContent: 'center'
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  viewMore: { color: '#AAA', fontSize: 12 },

  featuredList: { marginTop: 15, overflow: 'visible' },
  featuredCard: {
    width: width * 0.75, // Lấy 75% chiều rộng màn hình để lấp đầy khoảng trống
    borderRadius: 30,
    padding: 20,
    height: 180,
    marginRight: 15, // Khoảng cách giữa các card ngang
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },

  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  companyLogo: {
    width: 45,
    height: 45,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cardJobTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  cardCompany: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  bookmarkIcon: { fontSize: 20, color: '#FFF' },

  tagRow: { flexDirection: 'row', marginTop: 15 },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8
  },
  tagText: { color: '#FFF', fontSize: 11, fontWeight: '600' },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20
  },
  cardSalaryText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  cardLocationText: { color: '#FFF', fontSize: 12 },

  // Lưới 2 cột cho các công việc đề xuất
  suggestedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Cho phép xuống dòng
    justifyContent: 'space-between',
    marginTop: 15,
    marginBottom: 100 // Khoảng trống để không bị BottomTab che
  },
  suggestCard: {
    width: (width - 55) / 2, // Tính toán để 2 cột khít màn hình (trừ padding lề)
    borderRadius: 25,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
  },
  miniLogo: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10
  },
  suggestJobTitle: { fontWeight: 'bold', fontSize: 15, textAlign: 'center' },
  suggestCompany: { color: '#888', fontSize: 12, marginTop: 4 },
  suggestSalary: { fontWeight: 'bold', marginTop: 12, fontSize: 14, color: '#333' },

  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FFB300',
    alignSelf: 'center',
    marginTop: 4
  },

  /////messsge


  msgHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50, // Tạo khoảng cách với tai thỏ
    paddingBottom: 20,
  },
  msgTitle: { fontSize: 28, fontWeight: 'bold', color: '#000' },
  msgHeaderIcons: { flexDirection: 'row', alignItems: 'center' },

  // Container
  msgContainer: { flex: 1, paddingHorizontal: 20 },

  // Search Box
  msgSearchBox: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 25,
  },

  msgSectionLabel: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },

  // Cấu trúc Message Item (QUAN TRỌNG ĐỂ ĐỀU FORM)
  msgItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    width: '100%'
  },
  msgLogoCircle: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  msgLogoText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },

  msgItemBody: {
    flex: 1, // Đẩy phần bên phải sang lề trái
    marginLeft: 15,
    justifyContent: 'center'
  },
  msgItemName: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  msgItemSnippet: { fontSize: 14, color: '#888', marginTop: 3 },

  msgItemRight: {
    alignItems: 'flex-end',
    minWidth: 70, // Cố định chiều rộng để cột thời gian thẳng hàng dọc
    justifyContent: 'center'
  },
  msgItemTime: { fontSize: 12, color: '#AAA', marginBottom: 4 },
  msgBadge: {
    backgroundColor: '#5C9DFF', // Màu xanh chuẩn thiết kế
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5
  },
  msgBadgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  // Tab bar (giữ nguyên của bạn nhưng thêm shadow cho đẹp)
  bottomTab: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: 20,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
  },
  /////////////LỊCH SỬ ỨNG TUYỂN//////////////

  // Header Lịch sử
  histHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15
  },
  histHeaderTitle: { fontSize: 18, fontWeight: 'bold' },
  histRedCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#E31A1A', justifyContent: 'center', alignItems: 'center' },
  histMainTitle: { fontSize: 24, fontWeight: 'bold', marginVertical: 10 },

  // Bộ lọc Filter Chips
  filterWrapper: { paddingLeft: 20, marginVertical: 15, flexDirection: 'row' },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EEE',
    marginRight: 10,
    backgroundColor: '#FFF'
  },
  filterChipActive: { backgroundColor: '#FFB300', borderColor: '#FFB300' },
  filterText: { color: '#888', fontSize: 13 },
  filterTextActive: { color: '#FFF', fontWeight: 'bold' },

  // Job Card
  jobCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F5F5F5',
    // Tạo bóng đổ nhẹ
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    elevation: 2,
  },
  jobCardTop: { flexDirection: 'row', alignItems: 'center' },
  jobLogo: { width: 45, height: 45, borderRadius: 22.5, justifyContent: 'center', alignItems: 'center' },
  jobTitleText: { fontSize: 16, fontWeight: 'bold' },
  jobSubText: { fontSize: 12, color: '#AAA', marginTop: 2 },
  jobSalary: { fontSize: 14, fontWeight: 'bold', color: '#333' },

  jobCardBottom: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'flex-start'
  },
  statusBadge: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: { fontSize: 12, fontWeight: 'bold' },
  /////////////thông báo//////////
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 20,
  },
  notifHeaderTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1D1E' },
  backButton: { width: 40, height: 40, justifyContent: 'center' },

  // Section
  notifSectionLabel: { fontSize: 18, fontWeight: 'bold', color: '#1A1D1E', marginBottom: 15, marginTop: 10 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  seeMoreText: { color: '#AAA', fontSize: 14 },

  // Item
  notifItem: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  notifLogoCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifLogoText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  notifContentBody: {
    flex: 1,
    marginLeft: 15,
  },
  notifContentText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  notifTimeText: {
    fontSize: 12,
    color: '#AAA',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3F8CFF', // Màu xanh dương chấm thông báo
    marginLeft: 8,
  },
  ///////////////////////chat detail

  chatContainer: { flex: 1, backgroundColor: '#D1D5DB' }, // Nền xám nhạt bao quanh
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 10,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    alignItems: 'center'
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  backText: { color: '#3B82F6', fontSize: 18, marginRight: 10 },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#3b5998', justifyContent: 'center', alignItems: 'center' },
  avatarLetter: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  headerName: { fontWeight: 'bold', fontSize: 16, marginLeft: 10, color: '#333' },
  verifiedCheck: { backgroundColor: '#10B981', width: 14, height: 14, borderRadius: 7, marginLeft: 5, justifyContent: 'center', alignItems: 'center' },
  headerRight: { flexDirection: 'row', gap: 20 },
  headerIcon: { fontSize: 20, color: '#3B82F6' },

  messageList: { padding: 10 },
  bubbleWrapper: { marginBottom: 15, width: '100%' },
  meWrapper: { alignItems: 'flex-end' },
  otherWrapper: { alignItems: 'flex-start' },
  bubble: { maxWidth: '85%', padding: 12, borderRadius: 18 },
  bubbleMe: { backgroundColor: '#DCFCE7', borderBottomRightRadius: 2 }, // Màu xanh nhạt của bạn
  bubbleOther: { backgroundColor: '#FFF', borderBottomLeftRadius: 2 },
  bubbleText: { fontSize: 15, color: '#1F2937', lineHeight: 20 },
  bubbleFooter: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4, alignItems: 'center' },
  timeText: { fontSize: 11, color: '#9CA3AF' },
  checkMark: { fontSize: 11, color: '#9CA3AF' },

  chatInputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#FFF',
    alignItems: 'center',
    paddingBottom: 30
  },
  inputPlus: { fontSize: 28, color: '#3B82F6', marginRight: 10 },
  inputField: {
    flex: 1,
    height: 36,
    backgroundColor: '#F3F4F6',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginRight: 10
  },
  inputIcon: { fontSize: 22, color: '#3B82F6', marginLeft: 15 },
  inputIconSmall: { fontSize: 18, color: '#3B82F6' },
  ///chi tiết công việc

  detailContainer: { flex: 1, backgroundColor: '#FFF' },
  detailHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 10 },
  backButton: { fontSize: 24, fontWeight: 'bold' },
  bookmarkIcon: { fontSize: 24 },
  companySection: { alignItems: 'center', marginTop: 10 },
  fbLogoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#3b5998', justifyContent: 'center', alignItems: 'center' },
  fbLetterDetail: { color: '#FFF', fontSize: 45, fontWeight: 'bold' },
  jobTitleDetail: { fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  companyNameDetail: { color: '#999', marginTop: 5 },
  tagWrapper: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginTop: 20 },
  orangeTag: { backgroundColor: '#FDE6D2', paddingHorizontal: 15, paddingVertical: 6, borderRadius: 15 },
  orangeTagText: { color: '#E67E22', fontWeight: 'bold', fontSize: 13 },
  salaryRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 25, paddingHorizontal: 20 },
  salaryVal: { fontWeight: 'bold', fontSize: 17 },
  locationVal: { fontWeight: 'bold', fontSize: 17 },
  detailTabs: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  detailTabItem: { paddingBottom: 10, fontSize: 14, color: '#AAA' },
  activeTab: { color: '#000', borderBottomWidth: 2, borderBottomColor: '#000', fontWeight: 'bold' },
  contentPadding: { padding: 20 },
  descParagraph: { color: '#666', lineHeight: 22, marginBottom: 15 },
  descTitleDetail: { fontWeight: 'bold', marginBottom: 5 },
  btnApplyNow: { backgroundColor: '#FFB300', margin: 20, height: 55, borderRadius: 10, justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: 10, left: 0, right: 0 },
  btnApplyText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20, backgroundColor: '#FFF' },
  headerTitleCenter: { fontSize: 18, fontWeight: 'bold' },
  jobMiniInfo: { flexDirection: 'row', alignItems: 'center', padding: 15, marginTop: 10 },
  logoFBBlue: { width: 45, height: 45, borderRadius: 23, backgroundColor: '#3b5998', justifyContent: 'center', alignItems: 'center' },
  fbLetterSmall: { color: '#FFF', fontWeight: 'bold', fontSize: 20 },
  sectionHeading: { fontWeight: 'bold', fontSize: 16, marginTop: 25, marginBottom: 15, paddingHorizontal: 20 },
  rowSpace: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, gap: 10 },

  // Resume Cards
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  backArrow: { fontSize: 24, fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  miniJobInfo: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15 },
  logoFBBlue: { width: 45, height: 45, borderRadius: 23, backgroundColor: '#3b5998', justifyContent: 'center', alignItems: 'center' },
  fbLetterSmall: { color: '#FFF', fontWeight: 'bold', fontSize: 20 },
  jobNameSmall: { fontWeight: 'bold', fontSize: 15 },
  sectionTitle: { fontWeight: 'bold', fontSize: 16, marginTop: 25, marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },

  // Resume Cards
  resumeCard: { width: '48%', backgroundColor: '#FFF', borderRadius: 15, padding: 15, alignItems: 'center', borderWidth: 1, borderColor: '#EEE' },
  cardActive: { borderColor: '#3B82F6' },
  avatarRed: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#C0392B', marginBottom: 10 },
  checkCircleActive: { position: 'absolute', right: 10, top: 10, width: 18, height: 18, borderRadius: 9, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center' },
  checkText: { color: '#FFF', fontSize: 10 },

  // CV Mini Cards (Căn chỉnh đúng thiết kế)
  cvCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
    height: 80, // Độ cao cố định để cân đối
    justifyContent: 'center'
  },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8 // Tạo khoảng cách với tên bên dưới
  },
  tagTextWhite: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  cvCandidateName: { fontSize: 11, color: '#666' },
  checkCircleActiveSmall: { position: 'absolute', left: 10, top: 10, width: 16, height: 16, borderRadius: 8, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center' },
  checkTextSmall: { color: '#FFF', fontSize: 9 },
  checkCircleInactiveSmall: { position: 'absolute', left: 10, top: 10, width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: '#DDD' },

  // Form elements
  textArea: { flex: 2, backgroundColor: '#F9F9F9', borderRadius: 12, padding: 15, height: 90, textAlignVertical: 'top' },
  uploadBox: { flex: 1, backgroundColor: '#FFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', height: 90, borderStyle: 'dashed', borderWidth: 1, borderColor: '#DDD', marginLeft: 10 },
  uploadText: { fontSize: 10, color: '#E67E22', fontWeight: 'bold', marginTop: 5 },
  btnGold: { backgroundColor: '#FFB300', margin: 20, height: 55, borderRadius: 10, justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: 10, left: 0, right: 0 },
  btnGoldText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  //applu thanh cong
  successContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  illustrationSpace: {
    marginBottom: 40,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  successSubText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 50,
  },
  btnGoldFull: {
    backgroundColor: '#FFB300', // Màu vàng đặc trưng
    width: '100%',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  btnWhiteOutline: {
    backgroundColor: '#FFF',
    width: '100%',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFB300',
  },
  btnTextWhite: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  btnTextOrange: {
    color: '#FFB300',
    fontSize: 16,
    fontWeight: 'bold',
  },
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15 },
  backBtn: { fontSize: 24, fontWeight: 'bold' },
  headerTitle: { fontSize: 16, fontWeight: 'bold' },
  jobBrief: { flexDirection: 'row', alignItems: 'center', padding: 20, marginTop: 10 },
  fbIconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#3b5998', justifyContent: 'center', alignItems: 'center' },
  fbLetter: { color: '#FFF', fontSize: 26, fontWeight: 'bold' },
  jobName: { fontSize: 18, fontWeight: 'bold' },
  companyName: { color: '#888', fontSize: 14 },
  salary: { fontWeight: 'bold', fontSize: 15 },
  location: { color: '#888', fontSize: 12 },
  timelineTitle: { fontSize: 17, fontWeight: 'bold', marginHorizontal: 20, marginTop: 30, marginBottom: 20 },

  // Timeline Styles
  timelineContainer: { paddingHorizontal: 20 },
  stepRow: { flexDirection: 'row', minHeight: 70 },
  leftColumn: { alignItems: 'center', marginRight: 20 },
  circle: { width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', zIndex: 2 },
  circleActive: { backgroundColor: '#FFB300' },
  circleInactive: { backgroundColor: '#FFF', borderWidth: 2, borderColor: '#AAB8C2' },
  checkMark: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  innerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#AAB8C2' },
  line: { width: 2, position: 'absolute', top: 24, bottom: 0, zIndex: 1 },
  lineSolid: { backgroundColor: '#FFB300' },
  lineDashed: { backgroundColor: '#AAB8C2' }, // Bạn có thể dùng borderStyle: 'dashed' nếu cần

  rightColumn: { flex: 1, paddingTop: 2 },
  stepTitle: { fontSize: 15, fontWeight: 'bold', color: '#000' },
  textMuted: { color: '#000' }, // Trong thiết kế chữ vẫn đậm nhưng trạng thái thời gian là "Not yet"
  stepTime: { fontSize: 12, color: '#AAB8C2', marginTop: 4 },


  ///EMPLOYER
  safeContainer: { flex: 1, backgroundColor: '#F9F9F9' },
  content: { flex: 1 },
  // Header
  headerYellow: { backgroundColor: '#FFB300', padding: 20, borderBottomLeftRadius: 35, borderBottomRightRadius: 35, paddingTop: 40 },
  headerIconsRow: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginBottom: 15 },
  topIconText: { fontSize: 22, color: '#FFF', marginLeft: 20 },
  iconWithBadge: { position: 'relative' },
  badge: { position: 'absolute', right: -6, top: -2, backgroundColor: '#4267B2', borderRadius: 10, width: 18, height: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFF' },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  profileRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatarCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', position: 'relative' },
  fbLogoLarge: { width: 80, height: 80, borderRadius: 40 },
  cameraIcon: { position: 'absolute', right: 0, top: 25, backgroundColor: '#FFF', width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  companyNameText: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  companyDetailText: { color: '#FFF', fontSize: 13, opacity: 0.9 },

  body: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFB300', marginBottom: 15 },
  sectionTitleYellow: { fontSize: 16, fontWeight: 'bold', color: '#FFB300', marginTop: 25, marginBottom: 15 },

  // Chart
  chartCard: { backgroundColor: '#FFF', borderRadius: 25, padding: 20, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  chartTitle: { fontSize: 18, fontWeight: 'bold' },
  chartYear: { color: '#AAA' },
  legendRow: { flexDirection: 'row', marginTop: 15 },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
  legendText: { fontSize: 12, color: '#555' },
  chartGrid: { flexDirection: 'row', marginTop: 25, height: 180 },
  yAxis: { justifyContent: 'space-between', paddingBottom: 25 },
  yLabel: { fontSize: 11, color: '#AAA' },
  barContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', paddingLeft: 10 },
  column: { alignItems: 'center' },
  bars: { flexDirection: 'row', alignItems: 'flex-end' },
  barBlue: { width: 8, backgroundColor: '#007AFF', borderRadius: 4, marginHorizontal: 2 },
  barGreen: { width: 8, backgroundColor: '#2ECC71', borderRadius: 4, marginHorizontal: 2 },
  xLabel: { fontSize: 11, color: '#AAA', marginTop: 8 },

  // Cards
  miniCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 15, marginBottom: 15, elevation: 2 },
  miniCardTop: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#EEE', paddingBottom: 8 },
  miniLogoWrap: { flexDirection: 'row', alignItems: 'center' },
  smallLogo: { width: 18, height: 18 },
  fbText: { color: '#4267B2', fontWeight: 'bold', fontSize: 12 },
  miniApplied: { fontSize: 12, fontWeight: 'bold' },
  miniTitle: { fontSize: 15, fontWeight: 'bold', marginVertical: 8 },
  miniBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  miniDate: { fontSize: 10, color: '#AAA' },
  miniSalary: { fontWeight: 'bold', fontSize: 13 },

  jobHeaderRow: { flexDirection: 'row', justifyContent: 'flex-end', padding: 20, paddingTop: 40 },
  jobTopIcon: { fontSize: 22, color: '#555', marginLeft: 20 },
  subTabRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 15 },
  subTabBtn: { paddingVertical: 12, paddingHorizontal: 25, borderRadius: 25, backgroundColor: '#F2F2F2', marginHorizontal: 8 },
  subTabActive: { backgroundColor: '#FFB300' },
  subTabText: { color: '#AAA', fontWeight: 'bold' },
  subTextActive: { color: '#FFF' },

  mainJobCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 18, marginBottom: 18, elevation: 3 },
  mainCardTop: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#4267B2', paddingBottom: 5, width: '45%' },
  mainApplied: { fontSize: 13, fontWeight: 'bold' },
  mainJobTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  chaseText: { color: '#4267B2', fontSize: 13, marginBottom: 10 },
  mainCardInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  mainDetail: { fontSize: 11, color: '#888', marginBottom: 4 },
  xemBtn: { backgroundColor: '#FFB300', paddingVertical: 6, paddingHorizontal: 22, borderRadius: 15, marginBottom: 8, elevation: 3 },
  xemText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },
  mainSalary: { fontWeight: 'bold', fontSize: 14, color: '#444' },

  // Bottom Tab
  bottomNav: { height: 80, backgroundColor: '#FFF', flexDirection: 'row', borderTopLeftRadius: 25, borderTopRightRadius: 25, elevation: 15, shadowColor: '#000', shadowOpacity: 0.1, justifyContent: 'space-around', alignItems: 'center' },
  navItem: { alignItems: 'center', width: 60 },
  navIcon: { fontSize: 26, color: '#DDD' },
  navActiveLine: { width: 30, height: 4, backgroundColor: '#FFB300', borderRadius: 2, marginTop: 4 },

  ///menu nha tuyen dung
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', flexDirection: 'row' },
  employerSidebar: { 
    width: '75%', 
    backgroundColor: '#FFF', 
    padding: 20, 
    paddingTop: 40,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20 
  },
  closeBtn: { alignSelf: 'flex-end', marginBottom: 20 },
  closeIcon: { fontSize: 24, color: '#333' },
  sideProfile: { alignItems: 'center', marginBottom: 40 },
  sideAvatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  sideCompanyName: { fontSize: 22, fontWeight: 'bold', color: '#000' },
  sideLoc: { fontSize: 13, color: '#AAA' },
  sideMenuContent: { flex: 1 },
  sideMenuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15 },
  sideMenuIcon: { fontSize: 18, width: 35, color: '#666' },
  sideMenuText: { fontSize: 15, color: '#333', fontWeight: '500' },
  premiumBtn: { 
    backgroundColor: '#FFB300', 
    paddingVertical: 15, 
    borderRadius: 10, 
    alignItems: 'center',
    marginBottom: 20 
  },
  premiumText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  formContainer: { padding: 20 },
  formSectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    backgroundColor: '#FFF', 
    padding: 15, 
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EEE'
  },
  formSectionTitle: { fontWeight: 'bold', color: '#555' },
  inputWrapper: { marginBottom: 15 },
  inputLabel: { fontSize: 13, color: '#666', marginBottom: 8, marginLeft: 5 },
  textInputBox: { 
    backgroundColor: 'white', 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    height: 45, 
    borderWidth: 1, 
    borderColor: '#DDD',
    flexDirection: 'row',
    alignItems: 'center'
  },
  textAreaBox: { 
    backgroundColor: 'white', 
    borderRadius: 15, 
    padding: 15, 
    borderWidth: 1, 
    borderColor: '#DDD', 
    height: 100, 
    textAlignVertical: 'top' 
  },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  skillTag: { 
    borderWidth: 1, 
    borderColor: '#FFB300', 
    borderRadius: 20, 
    paddingHorizontal: 12, 
    paddingVertical: 5 
  },
  tagText: { color: '#FFB300', fontSize: 12 },
  addTagBtn: { 
    backgroundColor: '#FFB300', 
    width: 30, 
    height: 30, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  submitJobBtn: { 
    backgroundColor: '#FFB300', 
    borderRadius: 25, 
    height: 50, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginTop: 20,
    elevation: 5
  },
  submitJobText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  applicantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    // Hiệu ứng bóng đổ nhẹ
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  applicantAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EEE'
  },
  safeContainer: { flex: 1, backgroundColor: '#F8F9FA' },
  detailHeader: { padding: 20 },
  backIconSimple: { fontSize: 28, color: '#666' },
  detailContent: { flex: 1, paddingHorizontal: 20 },
  profileSummary: { alignItems: 'center', marginBottom: 30 },
  
  // Sửa lỗi hiển thị Avatar Kim Cương
  avatarDiamondOuter: { width: 140, height: 140, justifyContent: 'center', alignItems: 'center' },
  avatarDiamondInner: { 
    width: 110, 
    height: 110, 
    borderRadius: 20, 
    transform: [{ rotate: '45deg' }], 
    borderWidth: 3, 
    borderColor: '#FF4D4D', 
    overflow: 'hidden', 
    backgroundColor: 'white' 
  },
  diamondAvatar: { 
    width: 160, 
    height: 160, 
    transform: [{ rotate: '-45deg' }],
    resizeMode: 'cover'
  },
  
  candidateDetailName: { fontSize: 22, fontWeight: 'bold', color: '#000', marginTop: 25 },
  candidateRole: { fontSize: 14, color: '#888' },
  actionButtonDetailRow: { flexDirection: 'row', gap: 8, justifyContent: 'center', marginBottom: 20 },
  smallActionBtn: { borderWidth: 1, borderColor: '#DDD', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  smallActionBtnText: { color: '#333', fontSize: 13 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 15 },
  detailSectionTitleBold: { fontSize: 17, fontWeight: 'bold' },
  detailSectionAction: { color: '#FFB300', fontSize: 13 },
  detailCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 15, padding: 15, marginBottom: 10, elevation: 2 },
  cardDetailLogo: { width: 40, height: 40, borderRadius: 8 },
  cardDetailTextContainer: { flex: 1, marginLeft: 12 },
  cardTitle: { fontWeight: 'bold', fontSize: 15 },
  cardCompany: { color: '#666', fontSize: 13 },
  cardLocTime: { color: '#999', fontSize: 11 },
  cardYear: { color: '#999', fontSize: 12 },
  cvThumbnail: { width: 40, height: 40, backgroundColor: '#EEE', borderRadius: 5 },
  cvTextContainer: { flex: 1, marginLeft: 12, flexDirection: 'row', alignItems: 'center' },
  cvBadge: { backgroundColor: '#4267B2', padding: 5, borderRadius: 5, marginRight: 8 },
  cvBadgeText: { color: '#FFF', fontSize: 12 },
  cvFileName: { fontWeight: '500' },
  pdfBadge: { backgroundColor: '#FF4D4D', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  pdfBadgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  timelineDetailContainer: { backgroundColor: '#FFF', borderRadius: 15, padding: 20 },
  timelineRow: { flexDirection: 'row', marginBottom: 15 },
  timelineLineContainer: { alignItems: 'center', width: 24, marginRight: 12 },
  timelineIconCircle: { width: 22, height: 22, borderRadius: 11, borderColor: '#EEE', borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  timelineIconText: { fontSize: 12, color: '#CCC' },
  timelineLineVertical: { width: 1.5, height: 35, backgroundColor: '#EEE', position: 'absolute', top: 22 },
  timelineDetailTextRow: { flex: 1 },
  timelineDetailTitleText: { fontSize: 14, color: '#666' },
  timelineDetailStatusText: { fontSize: 11, color: '#AAA' }
});


