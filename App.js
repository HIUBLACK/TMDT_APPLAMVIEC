import React, { useState, useRef } from 'react';
import {
  StyleSheet, Text, View, Dimensions, TouchableOpacity,
  SafeAreaView, FlatList, StatusBar, Image, TextInput, ScrollView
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
  const [screen, setScreen] = useState('onboarding'); // 'onboarding', 'login', hoặc 'forgot_password','register','success_info','main'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userRole, setUserRole] = useState('candidate'); // 'candidate' hoặc 'employer'
  const flatListRef = useRef(null);

  const goToLogin = () => setScreen('login');
  if (screen === 'main') {
    return <MainTabNavigation />;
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
            onPress={() => setScreen('success_info')} // Chuyển sang chọn job sau khi login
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
const MainTabNavigation = () => {
  const [activeTab, setActiveTab] = useState('home');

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
              <View style={styles.avatarContainer}>
                <Image source={{ uri: 'https://i.pravatar.cc/100' }} style={styles.avatarImage} />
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
              <TouchableOpacity style={[styles.featuredCard, { backgroundColor: '#FFB300' }]}>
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
              <View style={[styles.suggestCard, { backgroundColor: '#FFF0F5' }]}>
                <View style={styles.miniLogo}><Text>🏀</Text></View>
                <Text style={styles.suggestJobTitle}>UX Designer</Text>
                <Text style={styles.suggestCompany}>Dribbble</Text>
                <Text style={styles.suggestSalary}>900tr/năm</Text>
              </View>
              <View style={[styles.suggestCard, { backgroundColor: '#F0F8FF' }]}>
                <View style={styles.miniLogo}><Text style={{ color: '#1877F2', fontWeight: 'bold' }}>f</Text></View>
                <Text style={styles.suggestJobTitle}>UX Designer</Text>
                <Text style={styles.suggestCompany}>Facebook</Text>
                <Text style={styles.suggestSalary}>900tr/năm</Text>
              </View>
            </View>
          </ScrollView>
        );
      case 'messages':
        return (
          <View style={styles.mainContent}>
            <Text style={styles.headerTitle}>Messages</Text>
            <TextInput style={styles.searchBar} placeholder="Tìm kiếm cuộc trò chuyện" />
            {['FaceBook', 'HP', 'Spotify'].map((company, idx) => (
              <View key={idx} style={styles.msgItem}>
                <View style={styles.msgIcon} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.msgName}>{company}</Text>
                  <Text style={styles.msgText} numberOfLines={1}>Bạn có sẵn sàng cho một cuộc phỏng...</Text>
                </View>
                <Text style={styles.msgTime}>11:45 am</Text>
              </View>
            ))}
          </View>
        );
      case 'history':
        return (
          <View style={styles.mainContent}>
            <Text style={styles.headerTitle}>Lịch sử ứng tuyển</Text>
            <Text style={styles.historySummary}>Bạn đã ứng tuyển 48 job</Text>
            <View style={styles.historyCard}>
              <Text style={styles.itemText}>UX Intern - Spotify</Text>
              <Text style={styles.statusReject}>Từ chối</Text>
            </View>
            <View style={styles.historyCard}>
              <Text style={styles.itemText}>UX Designer - Dribbble</Text>
              <Text style={styles.statusApprove}>Duyệt</Text>
            </View>
          </View>
        );
      case 'notifications':
        return (
          <View style={styles.mainContent}>
            <Text style={styles.headerTitle}>Thông báo</Text>
            <View style={styles.notiItem}>
              <Text style={styles.notiText}>Fiverr muốn phỏng vấn cuối cùng bạn...</Text>
              <Text style={styles.notiTime}>12 phút trước</Text>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFF' }}>
      {renderContent()}
      <View style={styles.bottomTab}>
        <TouchableOpacity onPress={() => setActiveTab('home')}>
          <Text style={{ color: activeTab === 'home' ? '#FFB300' : '#CCC', fontSize: 24 }}>🏠</Text>
          {activeTab === 'home' && <View style={styles.activeDot} />}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('messages')}>
          <Text style={{ color: activeTab === 'messages' ? '#FFB300' : '#CCC', fontSize: 24 }}>✉️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('history')}>
          <Text style={{ color: activeTab === 'history' ? '#FFB300' : '#CCC', fontSize: 24 }}>🕒</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('notifications')}>
          <Text style={{ color: activeTab === 'notifications' ? '#FFB300' : '#CCC', fontSize: 24 }}>🔔</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
  loginContainer: { flex: 1, backgroundColor: '#FFF', width: '100%' },
  backBtn: { padding: 20 },
  backIcon: { fontSize: 24, color: '#333' },
  loginContent: { paddingHorizontal: 30 },
  loginHeader: { fontSize: 26, fontWeight: 'bold', color: '#FFB300', marginBottom: 5 },
  loginSub: { color: '#888', marginBottom: 30 },
  tabRow: { flexDirection: 'row', marginBottom: 25 },
  tabBtn: { flex: 1, paddingVertical: 12, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  activeTab: { backgroundColor: '#FFB300', elevation: 2 },
  inactiveTab: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#FFB300', marginLeft: 10 },
  activeTabText: { color: '#FFF', fontWeight: 'bold' },
  inactiveTabText: { color: '#FFB300', fontWeight: 'bold' },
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
  msgItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  msgIcon: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#F0F0F0' },
  statusReject: { color: 'red', fontWeight: 'bold' },
  statusApprove: { color: 'green', fontWeight: 'bold' },
  historyCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#FAFAFA', borderRadius: 10, marginBottom: 10 },

  homeContainer: { flex: 1, paddingHorizontal: 20 },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  greetingText: { color: '#AAA', fontSize: 14 },
  profileName: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  avatarContainer: { position: 'relative' },
  avatarImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#EEE' },
  onlineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: 'red', position: 'absolute', right: 0, top: 0, borderWidth: 2, borderColor: '#FFF' },

  searchRow: { flexDirection: 'row', marginTop: 20, alignItems: 'center' },
  searchBox: { flex: 1, flexDirection: 'row', backgroundColor: '#F5F5F5', borderRadius: 12, padding: 12, alignItems: 'center' },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14 },
  filterBtn: { marginLeft: 12, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  viewMore: { color: '#AAA', fontSize: 12 },

  featuredList: { marginTop: 15 },
  featuredCard: { width: 280, borderRadius: 25, padding: 20, height: 170 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  companyLogo: { width: 40, height: 40, backgroundColor: '#FFF', borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  cardJobTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  cardCompany: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  tagRow: { flexDirection: 'row', marginTop: 15 },
  tag: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginRight: 8 },
  tagText: { color: '#FFF', fontSize: 11 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  cardSalaryText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  cardLocationText: { color: '#FFF', fontSize: 12 },

  suggestedGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, marginBottom: 20 },
  suggestCard: { width: '48%', borderRadius: 20, padding: 15, alignItems: 'center' },
  miniLogo: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  suggestJobTitle: { fontWeight: 'bold', fontSize: 14 },
  suggestCompany: { color: '#888', fontSize: 11 },
  suggestSalary: { fontWeight: 'bold', marginTop: 10 },

  activeDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#FFB300', alignSelf: 'center', marginTop: 4 }
});